import axios from 'axios';
import { PicPurifyResult } from '../types';

const PICPURIFY_API_BASE = 'https://www.picpurify.com/analyse/1.1';

export async function analyzeWithPicPurify(imageUrl: string): Promise<PicPurifyResult | null> {
  const apiKey = process.env.PICPURIFY_API_KEY;
  if (!apiKey) {
    console.warn('PicPurify API key not configured');
    return null;
  }

  try {
    const response = await axios.post(
      PICPURIFY_API_BASE,
      null,
      {
        params: {
          API_KEY: apiKey,
          url_image: imageUrl,
          task: 'porn_moderation,suggestive_nudity_moderation,gore_moderation,weapon_moderation,drug_moderation,hate_sign_moderation'
        }
      }
    );

    const data = response.data;
    
    if (data.status !== 'success') {
      console.error('PicPurify analysis failed:', data);
      return null;
    }

    // Aggregate results
    const categories: string[] = [];
    let isNSFW = false;
    let isViolent = false;
    let isHateful = false;
    let maxConfidence = 0;

    // Check porn moderation
    if (data.porn_moderation?.confidence_score > 0.7) {
      isNSFW = true;
      categories.push('Adult Content');
      maxConfidence = Math.max(maxConfidence, data.porn_moderation.confidence_score);
    }

    // Check suggestive content
    if (data.suggestive_nudity_moderation?.confidence_score > 0.7) {
      isNSFW = true;
      categories.push('Suggestive Content');
      maxConfidence = Math.max(maxConfidence, data.suggestive_nudity_moderation.confidence_score);
    }

    // Check gore
    if (data.gore_moderation?.confidence_score > 0.7) {
      isViolent = true;
      categories.push('Gore/Violence');
      maxConfidence = Math.max(maxConfidence, data.gore_moderation.confidence_score);
    }

    // Check weapons
    if (data.weapon_moderation?.confidence_score > 0.7) {
      isViolent = true;
      categories.push('Weapons');
      maxConfidence = Math.max(maxConfidence, data.weapon_moderation.confidence_score);
    }

    // Check drugs
    if (data.drug_moderation?.confidence_score > 0.7) {
      categories.push('Drug-related');
      maxConfidence = Math.max(maxConfidence, data.drug_moderation.confidence_score);
    }

    // Check hate signs
    if (data.hate_sign_moderation?.confidence_score > 0.7) {
      isHateful = true;
      categories.push('Hate Symbols');
      maxConfidence = Math.max(maxConfidence, data.hate_sign_moderation.confidence_score);
    }

    return {
      isNSFW,
      isViolent,
      isHateful,
      confidence: maxConfidence,
      categories: categories.length > 0 ? categories : ['Clean']
    };
  } catch (error: any) {
    console.error('PicPurify API error:', error.message);
    return null;
  }
}


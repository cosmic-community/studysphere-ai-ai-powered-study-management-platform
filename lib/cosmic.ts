import { createBucketClient } from '@cosmicjs/sdk'

export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
  readKey: process.env.COSMIC_READ_KEY as string,
  writeKey: process.env.COSMIC_WRITE_KEY as string,
})

// Simple error helper for better error handling
function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error;
}

// Data fetching functions with proper error handling
export async function getStudySessions() {
  try {
    const response = await cosmic.objects
      .find({ type: 'study-sessions' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    return response.objects;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch study sessions');
  }
}

export async function getLearningTopics() {
  try {
    const response = await cosmic.objects
      .find({ type: 'learning-topics' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    return response.objects;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch learning topics');
  }
}

export async function getAIQuizzes() {
  try {
    const response = await cosmic.objects
      .find({ type: 'ai-quizzes' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    return response.objects;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch AI quizzes');
  }
}

export async function getStudyResources() {
  try {
    const response = await cosmic.objects
      .find({ type: 'study-resources' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    return response.objects;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch study resources');
  }
}

export async function getAITips() {
  try {
    const response = await cosmic.objects
      .find({ type: 'ai-tips' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    return response.objects;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch AI tips');
  }
}

export async function getAppSettings() {
  try {
    const response = await cosmic.objects
      .find({ type: 'app-settings' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    return response.objects;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch app settings');
  }
}

export async function getParentReports() {
  try {
    const response = await cosmic.objects
      .find({ type: 'parent-reports' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    return response.objects;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch parent reports');
  }
}

export async function getLearningTopicBySlug(slug: string) {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'learning-topics', slug })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    return response.object;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return null;
    }
    throw new Error('Failed to fetch learning topic');
  }
}

export async function getQuizBySlug(slug: string) {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'ai-quizzes', slug })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    return response.object;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return null;
    }
    throw new Error('Failed to fetch quiz');
  }
}
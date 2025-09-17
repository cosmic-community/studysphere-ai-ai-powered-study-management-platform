import { getLearningTopics } from '@/lib/cosmic'
import { LearningTopic } from '@/types'
import Link from 'next/link'

export default async function LearningTopicsPreview() {
  const topics = await getLearningTopics() as LearningTopic[]

  const getSubjectColor = (subject: string) => {
    const colors: Record<string, string> = {
      'Mathematics': 'bg-blue-100 text-blue-800',
      'Science': 'bg-green-100 text-green-800',
      'English': 'bg-purple-100 text-purple-800',
      'History': 'bg-yellow-100 text-yellow-800',
      'Geography': 'bg-orange-100 text-orange-800',
      'Programming': 'bg-red-100 text-red-800'
    }
    return colors[subject] || 'bg-secondary-100 text-secondary-800'
  }

  const getDifficultyColor = (difficulty: string) => {
    const colors: Record<string, string> = {
      'Beginner': 'bg-success-100 text-success-800',
      'Intermediate': 'bg-warning-100 text-warning-800',
      'Advanced': 'bg-danger-100 text-danger-800'
    }
    return colors[difficulty] || 'bg-secondary-100 text-secondary-800'
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold text-secondary-900 mb-2">
            Learning Topics
          </h2>
          <p className="text-secondary-600">
            Explore comprehensive topics with step-by-step explanations and practice questions
          </p>
        </div>
        <Link href="/topics" className="btn btn-primary">
          View All Topics
        </Link>
      </div>

      {topics.length === 0 ? (
        <div className="card text-center py-12">
          <div className="text-4xl mb-4">📖</div>
          <h3 className="text-xl font-semibold text-secondary-900 mb-2">
            No Learning Topics Available
          </h3>
          <p className="text-secondary-600 mb-6">
            Learning topics will be displayed here once they are added to your content.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {topics.slice(0, 6).map((topic) => (
            <Link key={topic.id} href={`/topics/${topic.slug}`} className="card hover:shadow-lg transition-all duration-300 group">
              <div className="flex items-start justify-between mb-4">
                <h3 className="font-semibold text-secondary-900 group-hover:text-primary-600 transition-colors duration-200 line-clamp-2">
                  {topic.metadata.topic_name || topic.title}
                </h3>
              </div>
              
              <div className="flex items-center space-x-2 mb-3">
                <span className={`badge ${getSubjectColor(topic.metadata.subject?.value || '')}`}>
                  {topic.metadata.subject?.value || 'General'}
                </span>
                <span className={`badge ${getDifficultyColor(topic.metadata.difficulty_level?.value || '')}`}>
                  {topic.metadata.difficulty_level?.value || 'Beginner'}
                </span>
              </div>

              <p className="text-secondary-600 text-sm mb-4 line-clamp-3">
                {topic.metadata.description || 'No description available.'}
              </p>

              {topic.metadata.key_concepts && topic.metadata.key_concepts.length > 0 && (
                <div className="border-t border-secondary-100 pt-3">
                  <div className="text-xs text-secondary-500 mb-2">Key Concepts:</div>
                  <div className="flex flex-wrap gap-1">
                    {topic.metadata.key_concepts.slice(0, 3).map((concept, index) => (
                      <span key={index} className="text-xs bg-secondary-50 text-secondary-600 px-2 py-1 rounded">
                        {concept}
                      </span>
                    ))}
                    {topic.metadata.key_concepts.length > 3 && (
                      <span className="text-xs text-secondary-500">
                        +{topic.metadata.key_concepts.length - 3} more
                      </span>
                    )}
                  </div>
                </div>
              )}
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
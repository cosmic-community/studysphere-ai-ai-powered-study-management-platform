import { getStudySessions } from '@/lib/cosmic'
import { StudySession } from '@/types'
import Link from 'next/link'

export default async function StudySessionsOverview() {
  const sessions = await getStudySessions() as StudySession[]

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold text-secondary-900 mb-2">
            Recent Study Sessions
          </h2>
          <p className="text-secondary-600">
            Track learning progress and focus scores across different subjects
          </p>
        </div>
        <Link href="/sessions" className="btn btn-primary">
          View All Sessions
        </Link>
      </div>

      {sessions.length === 0 ? (
        <div className="card text-center py-12">
          <div className="text-4xl mb-4">📚</div>
          <h3 className="text-xl font-semibold text-secondary-900 mb-2">
            No Study Sessions Yet
          </h3>
          <p className="text-secondary-600 mb-6">
            Study sessions will appear here once students start their learning journey.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {sessions.slice(0, 4).map((session) => (
            <div key={session.id} className="card">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-semibold text-secondary-900 mb-1">
                    {session.metadata.student_name || 'Student'}
                  </h3>
                  <div className="flex items-center space-x-4 text-sm text-secondary-600">
                    <span className="badge badge-primary">
                      {session.metadata.subject?.value || 'General'}
                    </span>
                    <span>{session.metadata.duration_minutes || 0} minutes</span>
                  </div>
                </div>
                {session.metadata.focus_score && (
                  <div className="text-right">
                    <div className="text-2xl font-bold text-primary-600">
                      {session.metadata.focus_score}/10
                    </div>
                    <div className="text-xs text-secondary-500">Focus Score</div>
                  </div>
                )}
              </div>
              
              <div className="mb-4">
                <div className="text-sm text-secondary-600 mb-2">
                  {new Date(session.metadata.study_date || '').toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </div>
                {session.metadata.topics_covered && session.metadata.topics_covered.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {session.metadata.topics_covered.slice(0, 2).map((topic, index) => (
                      <span key={index} className="badge badge-secondary text-xs">
                        {topic.metadata?.topic_name || topic.title}
                      </span>
                    ))}
                    {session.metadata.topics_covered.length > 2 && (
                      <span className="badge badge-secondary text-xs">
                        +{session.metadata.topics_covered.length - 2} more
                      </span>
                    )}
                  </div>
                )}
              </div>

              {session.metadata.session_notes && (
                <p className="text-sm text-secondary-600 line-clamp-2">
                  {session.metadata.session_notes}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
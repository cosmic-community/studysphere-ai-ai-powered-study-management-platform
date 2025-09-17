import { getAITips } from '@/lib/cosmic'
import { AITip } from '@/types'

export default async function AITipsSection() {
  const tips = await getAITips() as AITip[]
  const activeTips = tips.filter(tip => tip.metadata.active)

  const getCategoryIcon = (category: string) => {
    const icons: Record<string, string> = {
      'Motivational': '🚀',
      'Study Technique': '📝',
      'Time Management': '⏰',
      'Focus & Concentration': '🎯',
      'Progress Tracking': '📊'
    }
    return icons[category] || '💡'
  }

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      'Motivational': 'bg-yellow-100 text-yellow-800',
      'Study Technique': 'bg-blue-100 text-blue-800',
      'Time Management': 'bg-green-100 text-green-800',
      'Focus & Concentration': 'bg-purple-100 text-purple-800',
      'Progress Tracking': 'bg-orange-100 text-orange-800'
    }
    return colors[category] || 'bg-secondary-100 text-secondary-800'
  }

  return (
    <div>
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-secondary-900 mb-4">
          AI-Powered Study Tips
        </h2>
        <p className="text-xl text-secondary-600 max-w-3xl mx-auto">
          Personalized tips and motivational messages to help students stay focused and improve their learning effectiveness.
        </p>
      </div>

      {activeTips.length === 0 ? (
        <div className="card text-center py-12">
          <div className="text-4xl mb-4">💡</div>
          <h3 className="text-xl font-semibold text-secondary-900 mb-2">
            No AI Tips Available
          </h3>
          <p className="text-secondary-600 mb-6">
            Personalized AI tips will appear here based on student performance and study patterns.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {activeTips.slice(0, 3).map((tip) => (
            <div key={tip.id} className="card border-l-4 border-l-primary-500 hover:shadow-lg transition-all duration-300">
              <div className="flex items-center space-x-3 mb-4">
                <div className="text-2xl">
                  {getCategoryIcon(tip.metadata.tip_category?.value || '')}
                </div>
                <div>
                  <h3 className="font-semibold text-secondary-900">
                    {tip.metadata.tip_title || tip.title}
                  </h3>
                  <span className={`badge ${getCategoryColor(tip.metadata.tip_category?.value || '')}`}>
                    {tip.metadata.tip_category?.value || 'General'}
                  </span>
                </div>
              </div>

              <div 
                className="text-secondary-700 prose prose-sm max-w-none"
                dangerouslySetInnerHTML={{ __html: tip.metadata.message || '' }}
              />

              <div className="flex items-center justify-between mt-4 pt-4 border-t border-secondary-100">
                {tip.metadata.target_subject && (
                  <span className="text-xs text-secondary-500">
                    Target: {tip.metadata.target_subject.value}
                  </span>
                )}
                {tip.metadata.trigger_condition && (
                  <span className="text-xs text-secondary-500">
                    Trigger: {tip.metadata.trigger_condition.value}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
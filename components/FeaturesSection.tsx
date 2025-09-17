export default function FeaturesSection() {
  const features = [
    {
      icon: '🧠',
      title: 'AI-Powered Quizzes',
      description: 'Interactive quizzes with detailed explanations and adaptive difficulty based on student performance.'
    },
    {
      icon: '📚',
      title: 'Comprehensive Learning Topics',
      description: 'Step-by-step explanations across multiple subjects with practice questions and key concepts.'
    },
    {
      icon: '🎯',
      title: 'Curated Study Resources',
      description: 'YouTube videos, articles, and interactive tools tailored to each learning topic and difficulty level.'
    },
    {
      icon: '📊',
      title: 'Progress Tracking',
      description: 'Detailed analytics on study sessions, focus scores, and learning progress over time.'
    },
    {
      icon: '👨‍👩‍👧‍👦',
      title: 'Parental Dashboard',
      description: 'Comprehensive reports with AI recommendations and insights into study habits and performance.'
    },
    {
      icon: '💡',
      title: 'Personalized AI Tips',
      description: 'Motivational messages and study techniques based on individual learning patterns and challenges.'
    },
  ]

  return (
    <div className="text-center">
      <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-4">
        Everything You Need for Effective Learning
      </h2>
      <p className="text-xl text-secondary-600 mb-12 max-w-3xl mx-auto">
        Our platform combines AI-powered learning assistance with comprehensive parental oversight to create the perfect study environment.
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {features.map((feature, index) => (
          <div key={index} className="card text-center hover:shadow-lg transition-shadow duration-300">
            <div className="text-4xl mb-4">{feature.icon}</div>
            <h3 className="text-xl font-semibold text-secondary-900 mb-3">
              {feature.title}
            </h3>
            <p className="text-secondary-600">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
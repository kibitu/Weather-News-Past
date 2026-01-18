'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Clock, Thermometer, Droplets, Wind, Gauge, AlertCircle, FileText, Lightbulb, Cloud } from 'lucide-react'
import { mockDisasterCases, mockTimelinePoints, mockExpertAnalyses } from '@/data/mockData'
import { TimelinePoint, ActionLog, ExpertAnalysis } from '@/types'

export default function CaseDetailPage() {
  const params = useParams()
  const router = useRouter()
  const caseId = params.id as string

  const [activeTab, setActiveTab] = useState<'experience' | 'log' | 'analysis'>('experience')
  const [currentTimelineIndex, setCurrentTimelineIndex] = useState(0)
  const [actionLogs, setActionLogs] = useState<ActionLog[]>([])
  const [userJudgment, setUserJudgment] = useState('')
  const [reasoning, setReasoning] = useState('')
  const [informationViewed, setInformationViewed] = useState<string[]>([])

  const disasterCase = mockDisasterCases.find(c => c.id === caseId)
  const timelinePoints = mockTimelinePoints[caseId] || []
  const currentPoint = timelinePoints[currentTimelineIndex]
  const expertAnalysis = mockExpertAnalyses[caseId]

  // ローカルストレージから行動ログを読み込み
  useEffect(() => {
    const storedLogs = localStorage.getItem('actionLogs')
    if (storedLogs) {
      const allLogs: ActionLog[] = JSON.parse(storedLogs)
      const caseLogs = allLogs.filter(log => log.disasterCaseId === caseId)
      setActionLogs(caseLogs)
    }
  }, [caseId])

  if (!disasterCase) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">事例が見つかりません</h1>
          <Link href="/" className="text-blue-600 hover:underline">
            ホームに戻る
          </Link>
        </div>
      </div>
    )
  }

  const handleNextTimeline = () => {
    if (currentTimelineIndex < timelinePoints.length - 1) {
      setCurrentTimelineIndex(currentTimelineIndex + 1)
    }
  }

  const handlePrevTimeline = () => {
    if (currentTimelineIndex > 0) {
      setCurrentTimelineIndex(currentTimelineIndex - 1)
    }
  }

  const handleSaveActionLog = () => {
    if (!userJudgment || !reasoning) {
      alert('判断と理由を入力してください')
      return
    }

    const newLog: ActionLog = {
      id: `log-${Date.now()}`,
      timestamp: currentPoint?.timestamp || new Date().toISOString(),
      disasterCaseId: caseId,
      userJudgment,
      reasoning,
      informationViewed: informationViewed,
      createdAt: new Date(),
    }

    // ローカルストレージから既存のログを取得
    const storedLogs = localStorage.getItem('actionLogs')
    const allLogs: ActionLog[] = storedLogs ? JSON.parse(storedLogs) : []
    
    // 新しいログを追加
    allLogs.push(newLog)
    
    // ローカルストレージに保存
    localStorage.setItem('actionLogs', JSON.stringify(allLogs))

    // 状態を更新
    setActionLogs([...actionLogs, newLog])
    setUserJudgment('')
    setReasoning('')
    setInformationViewed([])
    alert('行動ログを保存しました')
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'low': return 'bg-green-100 text-green-800'
      case 'medium': return 'bg-yellow-100 text-yellow-800'
      case 'high': return 'bg-orange-100 text-orange-800'
      case 'critical': return 'bg-red-100 text-red-800'
    }
    return 'bg-gray-100 text-gray-800'
  }

  const getSeverityLabel = (severity: string) => {
    switch (severity) {
      case 'low': return '低'
      case 'medium': return '中'
      case 'high': return '高'
      case 'critical': return '深刻'
    }
    return '不明'
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
          <Link href="/" className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-2 text-sm sm:text-base">
            <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5 mr-1.5 sm:mr-2" />
            ホームに戻る
          </Link>
          <h1 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900">{disasterCase.title}</h1>
          <p className="text-xs sm:text-sm text-gray-600 mt-1">{disasterCase.location} - {disasterCase.date}</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 lg:py-8">
        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-md mb-4 sm:mb-6">
          <div className="border-b border-gray-200">
            <nav className="flex -mb-px overflow-x-auto scrollbar-hide">
              <button
                onClick={() => setActiveTab('experience')}
                className={`px-3 sm:px-6 py-3 sm:py-4 font-medium text-xs sm:text-sm border-b-2 whitespace-nowrap transition-colors flex-shrink-0 ${
                  activeTab === 'experience'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                🎬 体感ビュー
              </button>
              <button
                onClick={() => setActiveTab('log')}
                className={`px-3 sm:px-6 py-3 sm:py-4 font-medium text-xs sm:text-sm border-b-2 whitespace-nowrap transition-colors flex-shrink-0 ${
                  activeTab === 'log'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                📝 行動ログ ({actionLogs.length})
              </button>
              <button
                onClick={() => setActiveTab('analysis')}
                className={`px-3 sm:px-6 py-3 sm:py-4 font-medium text-xs sm:text-sm border-b-2 whitespace-nowrap transition-colors flex-shrink-0 ${
                  activeTab === 'analysis'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                💡 プロ解説
              </button>
            </nav>
          </div>
        </div>

        {/* Content */}
        {activeTab === 'experience' && (
          <div className="space-y-6">
            {/* Video Area */}
            <div className="bg-white rounded-lg shadow-md p-4 sm:p-6">
              <h2 className="text-base sm:text-lg lg:text-xl font-bold text-gray-900 mb-3 sm:mb-4">映像・状況再現</h2>
              <div className="aspect-video bg-gradient-to-br from-gray-200 to-gray-300 rounded-lg flex items-center justify-center mb-4">
                <div className="text-center text-gray-600">
                  <FileText className="w-16 h-16 mx-auto mb-2 opacity-50" />
                  <p>映像コンテンツ</p>
                  <p className="text-sm mt-2">実際の映像や再現アニメーションがここに表示されます</p>
                </div>
              </div>
            </div>

            {/* Timeline */}
            {currentPoint && (
              <div className="bg-white rounded-lg shadow-md p-4 sm:p-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4 mb-4 sm:mb-6">
                  <h2 className="text-base sm:text-lg lg:text-xl font-bold text-gray-900 flex items-center">
                    <Clock className="w-5 h-5 sm:w-6 sm:h-6 mr-2" />
                    時系列タイムライン
                  </h2>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={handlePrevTimeline}
                      disabled={currentTimelineIndex === 0}
                      className="px-3 sm:px-4 py-1.5 sm:py-2 bg-gray-200 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-300 transition-colors text-xs sm:text-sm"
                    >
                      前へ
                    </button>
                    <span className="px-3 sm:px-4 py-1.5 sm:py-2 bg-blue-100 rounded-lg text-xs sm:text-sm font-semibold">
                      {currentTimelineIndex + 1} / {timelinePoints.length}
                    </span>
                    <button
                      onClick={handleNextTimeline}
                      disabled={currentTimelineIndex === timelinePoints.length - 1}
                      className="px-3 sm:px-4 py-1.5 sm:py-2 bg-gray-200 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-300 transition-colors text-xs sm:text-sm"
                    >
                      次へ
                    </button>
                  </div>
                </div>

                <div className="mb-4 sm:mb-6">
                  <div className="flex items-center gap-2 text-base sm:text-lg font-semibold text-gray-900 mb-3 sm:mb-4">
                    <Clock className="w-4 h-4 sm:w-5 sm:h-5" />
                    {currentPoint.timestamp}
                  </div>

                  {/* Weather Info */}
                  <div className="bg-blue-50 rounded-lg p-3 sm:p-4 mb-3 sm:mb-4">
                    <h3 className="text-sm sm:text-base font-semibold text-gray-900 mb-2 sm:mb-3 flex items-center">
                      <Cloud className="w-4 h-4 sm:w-5 sm:h-5 mr-1.5 sm:mr-2" />
                      天気情報
                    </h3>
                    <p className="text-sm sm:text-base text-gray-700 mb-3 sm:mb-4">{currentPoint.weatherInfo.description}</p>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
                      {currentPoint.weatherInfo.temperature !== undefined && (
                        <div className="flex items-center gap-2">
                          <Thermometer className="w-5 h-5 text-orange-500" />
                          <span className="text-sm">
                            <span className="font-semibold">気温:</span> {currentPoint.weatherInfo.temperature}°C
                          </span>
                        </div>
                      )}
                      {currentPoint.weatherInfo.precipitation !== undefined && (
                        <div className="flex items-center gap-2">
                          <Droplets className="w-5 h-5 text-blue-500" />
                          <span className="text-sm">
                            <span className="font-semibold">降水量:</span> {currentPoint.weatherInfo.precipitation}mm/h
                          </span>
                        </div>
                      )}
                      {currentPoint.weatherInfo.windSpeed !== undefined && (
                        <div className="flex items-center gap-2">
                          <Wind className="w-5 h-5 text-gray-500" />
                          <span className="text-sm">
                            <span className="font-semibold">風速:</span> {currentPoint.weatherInfo.windSpeed}m/s
                          </span>
                        </div>
                      )}
                      {currentPoint.weatherInfo.pressure !== undefined && (
                        <div className="flex items-center gap-2">
                          <Gauge className="w-5 h-5 text-purple-500" />
                          <span className="text-sm">
                            <span className="font-semibold">気圧:</span> {currentPoint.weatherInfo.pressure}hPa
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Damage Info */}
                  <div className="bg-red-50 rounded-lg p-3 sm:p-4 mb-3 sm:mb-4">
                    <h3 className="text-sm sm:text-base font-semibold text-gray-900 mb-2 sm:mb-3 flex items-center">
                      <AlertCircle className="w-4 h-4 sm:w-5 sm:h-5 mr-1.5 sm:mr-2" />
                      被害状況
                    </h3>
                    <div className="flex items-center gap-2 sm:gap-3 mb-2">
                      <span className={`px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-semibold ${getSeverityColor(currentPoint.damage.severity)}`}>
                        {getSeverityLabel(currentPoint.damage.severity)}
                      </span>
                    </div>
                    <p className="text-sm sm:text-base text-gray-700">{currentPoint.damage.description}</p>
                  </div>

                  {/* Events */}
                  {currentPoint.events.length > 0 && (
                    <div className="bg-yellow-50 rounded-lg p-3 sm:p-4">
                      <h3 className="text-sm sm:text-base font-semibold text-gray-900 mb-2 sm:mb-3">その時の出来事</h3>
                      <ul className="space-y-2">
                        {currentPoint.events.map((event, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="text-yellow-600 mt-1">•</span>
                            <span className="text-gray-700">{event}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Timeline Progress */}
                <div className="mt-6">
                  <div className="flex gap-2">
                    {timelinePoints.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => setCurrentTimelineIndex(idx)}
                        className={`flex-1 h-2 rounded transition-colors ${
                          idx === currentTimelineIndex
                            ? 'bg-blue-500'
                            : idx < currentTimelineIndex
                            ? 'bg-blue-300'
                            : 'bg-gray-200'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Action Log Input */}
            <div className="bg-white rounded-lg shadow-md p-4 sm:p-6">
              <h2 className="text-base sm:text-lg lg:text-xl font-bold text-gray-900 mb-3 sm:mb-4">あなたならどう判断しますか？</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    この時点での判断
                  </label>
                  <textarea
                    value={userJudgment}
                    onChange={(e) => setUserJudgment(e.target.value)}
                    placeholder="例: 避難を開始する、自宅待機を継続する..."
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    rows={3}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    その理由
                  </label>
                  <textarea
                    value={reasoning}
                    onChange={(e) => setReasoning(e.target.value)}
                    placeholder="なぜその判断をしたのか、どの情報を見てそう判断したか..."
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    rows={4}
                  />
                </div>
                <button
                  onClick={handleSaveActionLog}
                  className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold"
                >
                  行動ログを保存
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'log' && (
          <div className="bg-white rounded-lg shadow-md p-4 sm:p-6">
            <h2 className="text-base sm:text-lg lg:text-xl font-bold text-gray-900 mb-4 sm:mb-6">あなたの行動ログ</h2>
            {actionLogs.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                <FileText className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p>まだ行動ログがありません</p>
                <p className="text-sm mt-2">「体感ビュー」タブで判断を記録してください</p>
              </div>
            ) : (
              <div className="space-y-6">
                {actionLogs.map((log) => (
                  <div key={log.id} className="border border-gray-200 rounded-lg p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Clock className="w-4 h-4" />
                        {log.timestamp}
                      </div>
                      <div className="text-xs text-gray-500">
                        {new Date(log.createdAt).toLocaleString('ja-JP')}
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-1">判断:</h3>
                        <p className="text-gray-700">{log.userJudgment}</p>
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-1">理由:</h3>
                        <p className="text-gray-700">{log.reasoning}</p>
                      </div>
                      {log.informationViewed.length > 0 && (
                        <div>
                          <h3 className="font-semibold text-gray-900 mb-1">見た情報:</h3>
                          <ul className="list-disc list-inside text-gray-700">
                            {log.informationViewed.map((info, idx) => (
                              <li key={idx}>{info}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'analysis' && expertAnalysis && (
          <div className="space-y-4 sm:space-y-6">
            <div className="bg-white rounded-lg shadow-md p-4 sm:p-6">
              <h2 className="text-base sm:text-lg lg:text-xl font-bold text-gray-900 mb-4 sm:mb-6 flex items-center">
                <Lightbulb className="w-5 h-5 sm:w-6 sm:h-6 mr-2" />
                プロ解説
              </h2>

              {/* Key Points */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">重要なポイント</h3>
                <div className="space-y-4">
                  {expertAnalysis.keyPoints.map((point, idx) => (
                    <div key={idx} className="border-l-4 border-blue-500 pl-4 py-2">
                      <div className="text-sm text-gray-600 mb-1">{point.time}</div>
                      <h4 className="font-semibold text-gray-900 mb-2">{point.title}</h4>
                      <p className="text-gray-700">{point.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Risk Assessments */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">リスク評価</h3>
                <div className="space-y-4">
                  {expertAnalysis.riskAssessments.map((assessment, idx) => (
                    <div key={idx} className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="text-sm text-gray-600">{assessment.time}</div>
                        <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                          assessment.riskLevel === 'low' ? 'bg-green-100 text-green-800' :
                          assessment.riskLevel === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-red-100 text-red-800'
                        }`}>
                          {assessment.riskLevel === 'low' ? '低リスク' :
                           assessment.riskLevel === 'medium' ? '中リスク' : '高リスク'}
                        </span>
                      </div>
                      <h4 className="font-semibold text-gray-900 mb-2">{assessment.decision}</h4>
                      <p className="text-gray-700">{assessment.explanation}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recommendations */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">推奨される行動</h3>
                <div className="space-y-4">
                  {expertAnalysis.recommendations.map((rec, idx) => (
                    <div key={idx} className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <div className="text-sm text-gray-600 mb-2">{rec.time}</div>
                      <h4 className="font-semibold text-gray-900 mb-2">{rec.action}</h4>
                      <p className="text-gray-700">{rec.explanation}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { ArrowLeft, TrendingUp, AlertCircle, CheckCircle, FileText, BarChart3 } from 'lucide-react'
import { mockDisasterCases } from '@/data/mockData'
import { ActionLog, ReflectionData } from '@/types'

export default function ReflectionPage() {
  const [reflectionData, setReflectionData] = useState<ReflectionData>({
    totalCases: 0,
    totalLogs: 0,
    commonPatterns: [],
    improvementPoints: [],
    recentLogs: [],
  })

  useEffect(() => {
    // ローカルストレージから行動ログを取得
    const loadReflectionData = () => {
      const storedLogs = localStorage.getItem('actionLogs')
      if (storedLogs) {
        const logs: ActionLog[] = JSON.parse(storedLogs)
        const logsWithDates = logs.map(log => ({
          ...log,
          createdAt: new Date(log.createdAt),
        }))

        // 分析データを生成
        const totalCases = new Set(logs.map(log => log.disasterCaseId)).size
        const totalLogs = logs.length

        // 共通パターンの抽出（簡易版）
        const commonPatterns: string[] = []
        const judgmentKeywords = ['避難', '待機', '準備', '確認']
        judgmentKeywords.forEach(keyword => {
          const count = logs.filter(log => log.userJudgment.includes(keyword)).length
          if (count > 0) {
            commonPatterns.push(`${keyword}を選択した回数: ${count}回`)
          }
        })

        // 改善ポイント（簡易版）
        const improvementPoints: string[] = []
        if (logs.length > 0) {
          improvementPoints.push('行動ログを継続的に記録することで、判断の傾向が見えてきます')
          improvementPoints.push('タイムラインの早期段階での判断を増やすことを検討してください')
          improvementPoints.push('プロ解説と自分の判断を比較し、学びを深めましょう')
        }

        setReflectionData({
          totalCases,
          totalLogs,
          commonPatterns,
          improvementPoints,
          recentLogs: logsWithDates.slice(-5).reverse(), // 最新5件
        })
      }
    }

    loadReflectionData()
    
    // ローカルストレージの変更を監視
    const interval = setInterval(loadReflectionData, 1000)
    return () => clearInterval(interval)
  }, [])

  const getDisasterCaseTitle = (caseId: string) => {
    const disasterCase = mockDisasterCases.find(c => c.id === caseId)
    return disasterCase?.title || caseId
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
          <h1 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 flex items-center">
            <BarChart3 className="w-5 h-5 sm:w-6 sm:h-6 mr-2" />
            振り返りダッシュボード
          </h1>
          <p className="text-xs sm:text-sm text-gray-600 mt-1">あなたの学習傾向と改善ポイント</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 lg:py-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
          <div className="bg-white rounded-lg shadow-md p-4 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs sm:text-sm font-medium text-gray-600">体験した事例数</p>
                <p className="text-2xl sm:text-3xl font-bold text-gray-900 mt-2">{reflectionData.totalCases}</p>
              </div>
              <div className="p-2 sm:p-3 bg-blue-100 rounded-full">
                <FileText className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-4 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs sm:text-sm font-medium text-gray-600">記録した行動ログ</p>
                <p className="text-2xl sm:text-3xl font-bold text-gray-900 mt-2">{reflectionData.totalLogs}</p>
              </div>
              <div className="p-2 sm:p-3 bg-green-100 rounded-full">
                <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-4 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs sm:text-sm font-medium text-gray-600">学習傾向</p>
                <p className="text-2xl sm:text-3xl font-bold text-gray-900 mt-2">
                  {reflectionData.totalLogs > 0 ? '継続中' : '開始待ち'}
                </p>
              </div>
              <div className="p-2 sm:p-3 bg-purple-100 rounded-full">
                <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6 text-purple-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Common Patterns */}
        {reflectionData.commonPatterns.length > 0 && (
          <div className="bg-white rounded-lg shadow-md p-4 sm:p-6 mb-6 sm:mb-8">
            <h2 className="text-base sm:text-lg lg:text-xl font-bold text-gray-900 mb-3 sm:mb-4 flex items-center">
              <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6 mr-2" />
              あなたの判断パターン
            </h2>
            <div className="space-y-3">
              {reflectionData.commonPatterns.map((pattern, idx) => (
                <div key={idx} className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                  <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0" />
                  <span className="text-gray-700">{pattern}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Improvement Points */}
        {reflectionData.improvementPoints.length > 0 && (
          <div className="bg-white rounded-lg shadow-md p-4 sm:p-6 mb-6 sm:mb-8">
            <h2 className="text-base sm:text-lg lg:text-xl font-bold text-gray-900 mb-3 sm:mb-4 flex items-center">
              <AlertCircle className="w-5 h-5 sm:w-6 sm:h-6 mr-2" />
              改善ポイント
            </h2>
            <div className="space-y-3">
              {reflectionData.improvementPoints.map((point, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3 bg-yellow-50 rounded-lg">
                  <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">{point}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Recent Logs */}
        <div className="bg-white rounded-lg shadow-md p-4 sm:p-6">
          <h2 className="text-base sm:text-lg lg:text-xl font-bold text-gray-900 mb-3 sm:mb-4 flex items-center">
            <FileText className="w-5 h-5 sm:w-6 sm:h-6 mr-2" />
            最近の行動ログ
          </h2>
          {reflectionData.recentLogs.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <FileText className="w-16 h-16 mx-auto mb-4 opacity-50" />
              <p>まだ行動ログがありません</p>
              <p className="text-sm mt-2">事例を体験して、自分の判断を記録しましょう</p>
              <Link
                href="/"
                className="mt-4 inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold"
              >
                事例を選択する
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {reflectionData.recentLogs.map((log) => (
                <div key={log.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-3">
                    <Link
                      href={`/case/${log.disasterCaseId}`}
                      className="font-semibold text-blue-600 hover:text-blue-800 hover:underline"
                    >
                      {getDisasterCaseTitle(log.disasterCaseId)}
                    </Link>
                    <span className="text-xs text-gray-500">
                      {log.createdAt.toLocaleString('ja-JP')}
                    </span>
                  </div>
                  <div className="space-y-2">
                    <div>
                      <span className="text-sm font-medium text-gray-600">判断: </span>
                      <span className="text-sm text-gray-900">{log.userJudgment}</span>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-gray-600">理由: </span>
                      <span className="text-sm text-gray-700 line-clamp-2">{log.reasoning}</span>
                    </div>
                    <div className="text-xs text-gray-500 mt-2">
                      <span>タイムスタンプ: {log.timestamp}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Empty State */}
        {reflectionData.totalLogs === 0 && (
          <div className="bg-white rounded-lg shadow-md p-12 text-center mt-8">
            <TrendingUp className="w-20 h-20 mx-auto mb-4 text-gray-400" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              まだデータがありません
            </h3>
            <p className="text-gray-600 mb-6">
              事例を体験して、自分の判断を記録することで、ここに学習傾向が表示されます
            </p>
            <Link
              href="/"
              className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold"
            >
              事例を体験する
            </Link>
          </div>
        )}
      </main>
    </div>
  )
}
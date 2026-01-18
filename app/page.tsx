'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { 
  AlertTriangle, Cloud, Wind, Waves, ChevronLeft, ChevronRight, Filter,
  Zap, Mountain, Flame, Snowflake, Waves as Tsunami, Wind as Tornado
} from 'lucide-react'
import { mockDisasterCases } from '@/data/mockData'
import { DisasterType, DamageLevel } from '@/types'

const disasterTypeIcons: Record<DisasterType, typeof AlertTriangle> = {
  typhoon: Wind,
  'heavy-rain': Cloud,
  snow: Cloud,
  'storm-surge': Waves,
  earthquake: AlertTriangle,
  tsunami: Tsunami,
  tornado: Tornado,
  lightning: Zap,
  landslide: Mountain,
  heatwave: Flame,
  'cold-wave': Snowflake,
  flood: Waves,
}

const disasterTypeLabels: Record<DisasterType, string> = {
  typhoon: '台風',
  'heavy-rain': '豪雨',
  snow: '大雪',
  'storm-surge': '高潮',
  earthquake: '地震',
  tsunami: '津波',
  tornado: '竜巻',
  lightning: '落雷',
  landslide: '土砂災害',
  heatwave: '熱波',
  'cold-wave': '寒波',
  flood: '洪水',
}

const damageLevelLabels: Record<DamageLevel, string> = {
  minor: '軽微',
  moderate: '中程度',
  severe: '深刻',
  catastrophic: '甚大',
}

const damageLevelColors: Record<DamageLevel, string> = {
  minor: 'bg-green-100 text-green-800',
  moderate: 'bg-yellow-100 text-yellow-800',
  severe: 'bg-orange-100 text-orange-800',
  catastrophic: 'bg-red-100 text-red-800',
}

const ITEMS_PER_PAGE = 6

export default function Home() {
  const [selectedType, setSelectedType] = useState<DisasterType | 'all'>('all')
  const [selectedDamageLevel, setSelectedDamageLevel] = useState<DamageLevel | 'all'>('all')
  const [currentPage, setCurrentPage] = useState(1)

  if (!mockDisasterCases || mockDisasterCases.length === 0) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">データを読み込めませんでした</h1>
        </div>
      </div>
    )
  }

  // フィルタリング
  const filteredCases = useMemo(() => {
    return mockDisasterCases.filter((disasterCase) => {
      const typeMatch = selectedType === 'all' || disasterCase.type === selectedType
      const damageMatch = selectedDamageLevel === 'all' || disasterCase.damageLevel === selectedDamageLevel
      return typeMatch && damageMatch
    })
  }, [selectedType, selectedDamageLevel])

  // ページネーション
  const totalPages = Math.ceil(filteredCases.length / ITEMS_PER_PAGE)
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
  const endIndex = startIndex + ITEMS_PER_PAGE
  const paginatedCases = filteredCases.slice(startIndex, endIndex)

  // フィルタが変更されたらページを1にリセット
  const handleFilterChange = (type: DisasterType | 'all', damage: DamageLevel | 'all') => {
    setSelectedType(type)
    setSelectedDamageLevel(damage)
    setCurrentPage(1)
  }

  const featuredCase = mockDisasterCases.find(c => c.casualties > 50) || mockDisasterCases[0]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
          <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900">
            天気危機体感アプリ
          </h1>
          <p className="text-sm sm:text-base text-gray-600 mt-1 sm:mt-2">
            過去から学ぶ防災行動
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12">
        {/* Hero Section */}
        {featuredCase && (
          <section className="mb-6 sm:mb-8 lg:mb-12">
            <div className="bg-white rounded-lg shadow-lg p-4 sm:p-6 lg:p-8 mb-6 sm:mb-8">
              <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">
                最新の災害ピックアップ
              </h2>
              <Link
                href={`/case/${featuredCase.id}`}
                className="block group cursor-pointer"
              >
                <div className="bg-gradient-to-r from-red-500 to-orange-500 rounded-lg p-4 sm:p-6 text-white hover:shadow-xl transition-shadow">
                  <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-3">
                    {(() => {
                      const Icon = disasterTypeIcons[featuredCase.type]
                      return <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                    })()}
                    <span className="px-2 sm:px-3 py-1 bg-white/20 rounded-full text-xs sm:text-sm font-semibold">
                      {disasterTypeLabels[featuredCase.type]}
                    </span>
                    <span className={`px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-semibold ${damageLevelColors[featuredCase.damageLevel]}`}>
                      {damageLevelLabels[featuredCase.damageLevel]}
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl lg:text-2xl font-bold mb-2 group-hover:underline">
                    {featuredCase.title}
                  </h3>
                  <p className="text-sm sm:text-base text-white/90 mb-3 sm:mb-4">
                    {featuredCase.description}
                  </p>
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-xs sm:text-sm">
                    <span>📅 {featuredCase.date}</span>
                    <span>📍 {featuredCase.location}</span>
                    <span className="bg-white/20 px-2 sm:px-3 py-1 rounded-full font-semibold">
                      ⚠️ 死者・行方不明: {featuredCase.casualties}名
                    </span>
                  </div>
                </div>
              </Link>
            </div>
          </section>
        )}

        {/* Filter Section */}
        <section className="mb-6 sm:mb-8">
          <div className="bg-white rounded-lg shadow-md p-4 sm:p-6">
            <div className="flex items-center gap-2 mb-3 sm:mb-4">
              <Filter className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" />
              <h2 className="text-base sm:text-lg lg:text-xl font-bold text-gray-900">
                ジャンルで絞り込む
              </h2>
            </div>
            
            {/* 災害タイプフィルター */}
            <div className="mb-4">
              <h3 className="text-xs sm:text-sm font-medium text-gray-700 mb-2">災害タイプ</h3>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => handleFilterChange('all', selectedDamageLevel)}
                  className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors ${
                    selectedType === 'all'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  すべて
                </button>
                {Object.entries(disasterTypeLabels).map(([type, label]) => {
                  const Icon = disasterTypeIcons[type as DisasterType]
                  return (
                    <button
                      key={type}
                      onClick={() => handleFilterChange(type as DisasterType, selectedDamageLevel)}
                      className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors flex items-center gap-1.5 sm:gap-2 ${
                        selectedType === type
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      {label}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* 被害規模フィルター */}
            <div>
              <h3 className="text-xs sm:text-sm font-medium text-gray-700 mb-2">被害規模</h3>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => handleFilterChange(selectedType, 'all')}
                  className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors ${
                    selectedDamageLevel === 'all'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  すべて
                </button>
                {Object.entries(damageLevelLabels).map(([level, label]) => (
                  <button
                    key={level}
                    onClick={() => handleFilterChange(selectedType, level as DamageLevel)}
                    className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors ${
                      selectedDamageLevel === level
                        ? 'bg-blue-600 text-white'
                        : damageLevelColors[level as DamageLevel]
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Cases Grid */}
        <section>
          <div className="flex items-center justify-between mb-4 sm:mb-6">
            <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900">
              事例を選択 ({filteredCases.length}件)
            </h2>
          </div>
          
          {paginatedCases.length === 0 ? (
            <div className="bg-white rounded-lg shadow-md p-12 text-center">
              <p className="text-gray-600 mb-4">該当する事例が見つかりませんでした</p>
              <button
                onClick={() => handleFilterChange('all', 'all')}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold"
              >
                フィルターをリセット
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {paginatedCases.map((disasterCase) => {
                  const Icon = disasterTypeIcons[disasterCase.type]
                  return (
                    <Link
                      key={disasterCase.id}
                      href={`/case/${disasterCase.id}`}
                      className="block bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow overflow-hidden group cursor-pointer"
                    >
                      <div className="h-48 bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center relative">
                        <Icon className="w-16 h-16 text-gray-400" />
                        <div className="absolute top-2 right-2">
                          <span className={`px-2 py-1 rounded text-xs font-semibold ${damageLevelColors[disasterCase.damageLevel]}`}>
                            {damageLevelLabels[disasterCase.damageLevel]}
                          </span>
                        </div>
                      </div>
                      <div className="p-6">
                        <div className="flex items-center gap-2 mb-3">
                          <Icon className="w-5 h-5 text-gray-600" />
                          <span className="px-2 py-1 bg-gray-100 rounded text-sm font-semibold text-gray-700">
                            {disasterTypeLabels[disasterCase.type]}
                          </span>
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                          {disasterCase.title}
                        </h3>
                        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                          {disasterCase.description}
                        </p>
                        <div className="flex items-center gap-4 text-xs text-gray-500 mb-2">
                          <span>📅 {disasterCase.date}</span>
                          <span>📍 {disasterCase.location}</span>
                        </div>
                        <div className="pt-2 border-t border-gray-200">
                          <span className="text-xs font-semibold text-red-600">
                            ⚠️ 死者・行方不明: {disasterCase.casualties}名
                          </span>
                        </div>
                      </div>
                    </Link>
                  )
                })}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="mt-6 sm:mt-8 flex items-center justify-center gap-1 sm:gap-2 flex-wrap">
                  <button
                    onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                    disabled={currentPage === 1}
                    className={`p-1.5 sm:p-2 rounded-lg transition-colors ${
                      currentPage === 1
                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        : 'bg-white text-gray-700 hover:bg-gray-100 shadow-md'
                    }`}
                  >
                    <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
                  </button>
                  
                  <div className="flex items-center gap-1 flex-wrap justify-center">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                      <button
                        key={page}
                        onClick={() => setCurrentPage(page)}
                        className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors ${
                          currentPage === page
                            ? 'bg-blue-600 text-white'
                            : 'bg-white text-gray-700 hover:bg-gray-100 shadow-md'
                        }`}
                      >
                        {page}
                      </button>
                    ))}
                  </div>

                  <button
                    onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                    disabled={currentPage === totalPages}
                    className={`p-1.5 sm:p-2 rounded-lg transition-colors ${
                      currentPage === totalPages
                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        : 'bg-white text-gray-700 hover:bg-gray-100 shadow-md'
                    }`}
                  >
                    <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
                  </button>
                </div>
              )}
            </>
          )}
        </section>

        {/* Navigation */}
        <section className="mt-8 sm:mt-12">
          <div className="bg-white rounded-lg shadow-md p-4 sm:p-6">
            <h2 className="text-base sm:text-lg lg:text-xl font-bold text-gray-900 mb-3 sm:mb-4">
              その他の機能
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Link
                href="/reflection"
                className="p-4 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors"
              >
                <h3 className="font-semibold text-gray-900 mb-2">
                  📊 振り返りダッシュボード
                </h3>
                <p className="text-sm text-gray-600">
                  あなたの学習傾向と改善ポイントを確認
                </p>
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white mt-12 sm:mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          <p className="text-center text-xs sm:text-sm text-gray-400">
            © 2024 天気危機体感アプリ - 過去から学ぶ防災行動
          </p>
        </div>
      </footer>
    </div>
  )
}
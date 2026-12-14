import React, { useState, useEffect, useMemo } from 'react';
import {
  ShoppingBag, Heart, User, Search, Menu, X, ChevronRight, ChevronLeft,
  MapPin, Clock, Phone, Sparkles, Gift, Calendar, CheckCircle2, Truck,
  CreditCard, ShieldCheck, ArrowRight, Star, Plus, Minus, Trash2,
  BookOpen, HelpCircle, Award, Flower2, Mail, Send, ExternalLink, Info
} from 'lucide-react';

// ============================================================================
// 模擬資料庫 (MOCK DATABASE - 香港野獸派花店專屬數據)
// ============================================================================

const INITIAL_PRODUCTS = [
  {
    id: 'tb-hk-001',
    name: '「維港暮色」厄瓜多爾進口紅玫瑰花束',
    englishName: 'Victoria Dusk - Ecuadorian Red Roses',
    category: 'fresh',
    subCategory: '求婚與紀念日',
    occasion: ['情人節', '求婚紀念'],
    price: 1680,
    originalPrice: 1980,
    tag: '香港限定熱賣',
    rating: 4.9,
    reviews: 128,
    palette: ['#4A0E17', '#1B3022', '#C5A059'],
    svgType: 'rose-bouquet',
    story: '靈感源自傍晚時分維多利亞港的深邃暮色。嚴選海拔 2,800 米厄瓜多爾火山區紅玫瑰，花瓣厚實如絲絨，搭配進口尤加利葉與暗紅落新婦，訴說濃烈而克制的港式浪漫。',
    materials: ['厄瓜多爾頂級 Freedom 紅玫瑰 19 枝', '荷蘭進口銀葉菊', '澳洲尤加利葉', '進口暗紅落新婦', '野獸派專屬墨綠絲絨緞帶'],
    sizes: [
      { label: '經典款 (19枝)', priceMod: 0, desc: '高約 50cm，適合週年紀念' },
      { label: '奢華款 (33枝)', priceMod: 900, desc: '高約 65cm，求婚儀式首選' },
      { label: '極致典藏 (52枝)', priceMod: 1800, desc: '高約 75cm，全場矚目焦點' }
    ]
  },
  {
    id: 'tb-hk-002',
    name: '「太平山晨霧」白綠色系法式田園花束',
    englishName: 'The Peak Mist - White & Green Bouquet',
    category: 'fresh',
    subCategory: '日常花束',
    occasion: ['母親節', '日常贈禮'],
    price: 980,
    originalPrice: null,
    tag: '花藝師推薦',
    rating: 4.8,
    reviews: 94,
    palette: ['#F4F6F0', '#2E4A36', '#D4AF37'],
    svgType: 'white-bouquet',
    story: '清晨薄霧籠罩山頂，陽光穿透樹梢灑落露水。以肯亞白荔枝玫瑰為主調，揉合日本小手球與翠綠洋桔梗，為忙碌的都市生活帶來一抹寧靜呼吸。',
    materials: ['肯亞白荔枝玫瑰 12 枝', '日本進口小手球', '綠色洋桔梗', '雪柳葉', '法式霧面牛皮紙包裝'],
    sizes: [
      { label: '標準款 (M)', priceMod: 0, desc: '高約 42cm，適合居家餐桌' },
      { label: '豐盛款 (L)', priceMod: 450, desc: '高約 55cm，更顯大氣層次' }
    ]
  },
  {
    id: 'tb-hk-003',
    name: '「星光夜曲」經典莫奈花園永生花禮盒',
    englishName: 'Nocturne - Monet Garden Preserved Box',
    category: 'preserved',
    subCategory: '經典永生花盒',
    occasion: ['情人節', '母親節'],
    price: 1380,
    originalPrice: 1580,
    tag: '可保存3年',
    rating: 5.0,
    reviews: 215,
    palette: ['#8B5A6E', '#1B3022', '#C5A059'],
    svgType: 'preserved-box',
    story: '將莫奈畫筆下的吉維尼花園封存於野獸派經典墨綠金邊禮盒中。日本大地農園進口永生玫瑰，歷經 108 道精密工藝脫水保色，讓愛意無懼香港潮濕天氣，長久綻放。',
    materials: ['日本大地農園進口永生玫瑰 9 朵', '永生繡球花', '永生兔尾草與滿天星', '野獸派燙金雙層絨面禮盒'],
    sizes: [
      { label: '經典方盒 (20x20cm)', priceMod: 0, desc: '附專屬防塵亞加力蓋' },
      { label: '尊貴抽屜雙層盒', priceMod: 600, desc: '下層可放置珠寶或香水禮品' }
    ]
  },
  {
    id: 'tb-hk-004',
    name: '「小王子與狐狸」永生花玻璃罩夜燈',
    englishName: 'Le Petit Prince - Preserved Glass Dome',
    category: 'preserved',
    subCategory: '永生花玻璃罩',
    occasion: ['聖誕限定', '情人節'],
    price: 1180,
    originalPrice: null,
    tag: '聖誕熱選',
    rating: 4.9,
    reviews: 176,
    palette: ['#B22222', '#D4AF37', '#1C1C1C'],
    svgType: 'glass-dome',
    story: '「正是你為你的玫瑰花費的時間，才使你的玫瑰變得如此重要。」高透光手工吹製玻璃罩內，一朵熾熱紅玫瑰與手工微縮狐狸雕塑相依，底座內置暖光 LED 燈串。',
    materials: ['日本進口特大號永生紅玫瑰 1 朵', '手工彩繪微縮狐狸擺件', '永生苔蘚與情人草', '胡桃木暖光 LED 底座'],
    sizes: [
      { label: '標準版 (高22cm)', priceMod: 0, desc: 'USB 充電式暖光底座' },
      { label: '音樂盒典藏版', priceMod: 320, desc: '內置《玫瑰人生》機械八音盒' }
    ]
  },
  {
    id: 'tb-hk-005',
    name: '「東方茶韻」白桃烏龍藤條無火香薰 200ml',
    englishName: 'Oriental Tea - White Peach Oolong Diffuser',
    category: 'fragrance',
    subCategory: '藤條香薰',
    occasion: ['日常贈禮', '聖誕限定'],
    price: 520,
    originalPrice: null,
    tag: '中環店銷冠',
    rating: 4.7,
    reviews: 89,
    palette: ['#D4AF37', '#1B3022', '#F9F8F6'],
    svgType: 'diffuser',
    story: '由法國格拉斯調香師專為亞洲居室調製。前調是清甜多汁的嶺南白桃，中調轉入炭焙武夷烏龍茶葉的醇厚，尾調以雪松與白麝香收結，營造中環精品酒店般的靜謐氛圍。',
    materials: ['法國進口植物精油基底', '手工打磨墨綠玻璃瓶身', '天然黑色蘆葦擴香藤條 8 枝', '持久擴香約 3-4 個月'],
    sizes: [
      { label: '200ml 經典裝', priceMod: 0, desc: '適合睡房或書房 (150-250呎)' },
      { label: '500ml 客廳尊享裝', priceMod: 460, desc: '適合客廳或辦公室 (400呎以上)' }
    ]
  },
  {
    id: 'tb-hk-006',
    name: '「琥珀森林」手工吹製流金玻璃花瓶',
    englishName: 'Amber Forest - Handblown Glass Vase',
    category: 'fragrance',
    subCategory: '設計師花瓶',
    occasion: ['新店開張', '日常贈禮'],
    price: 860,
    originalPrice: 1050,
    tag: '藝術家聯乘',
    rating: 4.8,
    reviews: 42,
    palette: ['#C5A059', '#5C4033', '#F9F8F6'],
    svgType: 'vase',
    story: '每一只花瓶皆由資深玻璃工匠在高溫下手工吹製，融入天然礦物金箔紋理，光影折射下宛如秋日陽光穿透森林。即使不插花，亦是一件獨立的現代藝術雕塑。',
    materials: ['無鉛高硼矽手工吹製玻璃', '24K 金箔熔鑄紋理', '防滑絨面瓶底設計'],
    sizes: [
      { label: '中號 (高24cm)', priceMod: 0, desc: '適合擺放 10-15 枝鮮花' },
      { label: '大號 (高32cm)', priceMod: 380, desc: '適合長枝花材或玄關陳設' }
    ]
  },
  {
    id: 'tb-hk-007',
    name: '「金玉滿堂」尊貴新店開張雙層祝賀花籃',
    englishName: 'Prosperity - Grand Opening Floral Stand',
    category: 'occasions',
    subCategory: '新店開張花籃',
    occasion: ['新店開張'],
    price: 2680,
    originalPrice: null,
    tag: '附手寫書法賀牌',
    rating: 5.0,
    reviews: 67,
    palette: ['#D4AF37', '#8B0000', '#1B3022'],
    svgType: 'opening-stand',
    story: '專為香港商業開幕、畫廊首展及喬遷誌慶設計。摒棄傳統俗套配色，採用香檳金玫瑰、天堂鳥、進口大花蕙蘭與黃金葉，搭配訂製墨綠金字書法賀牌，盡顯送禮者卓越品味。',
    materials: ['進口香檳玫瑰與紅掌', '荷蘭大花蕙蘭', '天堂鳥與散尾葵', '1.8米實木藝術三腳花架', '免費附送繁體書法燙金賀牌'],
    sizes: [
      { label: '標準氣派款 (高175cm)', priceMod: 0, desc: '適合商場店舖及寫字樓' },
      { label: '旗艦雙層款 (高195cm)', priceMod: 1200, desc: '花量倍增，適合大型開幕典禮' }
    ]
  },
  {
    id: 'tb-hk-008',
    name: '「溫柔歲月」母親節限定康乃馨芍藥花籃',
    englishName: 'Graceful Years - Mother’s Day Basket',
    category: 'occasions',
    subCategory: '母親節限定',
    occasion: ['母親節'],
    price: 1280,
    originalPrice: 1480,
    tag: '季節限定',
    rating: 4.9,
    reviews: 153,
    palette: ['#E6A8B8', '#F9F8F6', '#2E4A36'],
    svgType: 'mother-basket',
    story: '五月初夏，荷蘭進口重瓣芍藥如期盛放。搭配復古粉紫康乃馨與噴泉草，盛載於手工編織藤籃中，無需另備花瓶即可直接擺放，向母親獻上最溫柔的敬意。',
    materials: ['荷蘭進口珊瑚魅惑芍藥 5 枝', '哥倫比亞復古粉康乃馨', '紫羅蘭與粉紅洋桔梗', '手工編織藤籃及保水花泥'],
    sizes: [
      { label: '經典藤籃裝', priceMod: 0, desc: '直徑約 35cm，高約 38cm' },
      { label: '奢華禮籃裝 (含香薰蠟燭)', priceMod: 420, desc: '額外搭配野獸派迷你香薰蠟燭' }
    ]
  }
];

const HK_BOUTIQUES = [
  {
    id: 'central',
    district: '香港島 · 中環',
    name: '中環置地廣場旗艦店 (LANDMARK)',
    address: '香港中環皇后大道中 15 號置地廣塲中庭 2 樓 218 號舖',
    hours: '星期一至日 10:30 - 20:30',
    phone: '+852 2810 8899',
    transport: '港鐵中環站 G 出口步行 2 分鐘',
    features: ['全線鮮花及永生花系列', '專屬高級訂製花藝諮詢室', '香氛體驗吧及刻字服務'],
    desc: '坐落於香港核心金融與奢華時尚地標置地廣塲，店內以墨綠大理石與黃銅元素打造出宛如巴黎私人植物學家的藏書閣。'
  },
  {
    id: 'tst',
    district: '九龍 · 尖沙咀',
    name: '尖沙咀 K11 MUSEA 藝術概念店',
    address: '九龍尖沙咀梳士巴利道 18 號 K11 MUSEA 1 樓 115 號舖',
    hours: '星期一至日 11:00 - 21:30',
    phone: '+852 2368 6622',
    transport: '港鐵尖東站 J 出口直達',
    features: ['大型季節花藝藝術裝置展區', '週末花藝工作坊專屬空間', '限量版藝術家聯乘花器'],
    desc: '毗鄰維多利亞港海濱，融合文化硅谷的藝術基因，定期邀請國際花藝大師駐場創作大型懸浮花藝裝置。'
  },
  {
    id: 'cwb',
    district: '香港島 · 銅鑼灣',
    name: '銅鑼灣利園一期精品店 (Lee Garden One)',
    address: '香港銅鑼灣希慎道 33 號利園一期 2 樓 205 號舖',
    hours: '星期一至日 10:30 - 20:30',
    phone: '+852 2577 3311',
    transport: '港鐵銅鑼灣站 F1 出口步行 4 分鐘',
    features: ['精品永生花禮盒專區', '家居香氛與真絲睡衣系列', 'VIP 專屬極速取貨通道'],
    desc: '隱匿於銅鑼灣繁華街區中的靜謐綠洲，專為注重生活質感的顧客提供私密而貼心的選花體驗。'
  }
];

const WORKSHOPS_DATA = [
  {
    id: 'ws-01',
    title: '法式自然風螺旋手綁花束工作坊',
    date: '2026年12月12日 (星期六)',
    time: '14:30 - 16:30',
    location: '尖沙咀 K11 MUSEA 藝術概念店',
    instructor: '首席花藝總監 Julian Wong (法國 Piverdie 花藝學院認證)',
    price: 980,
    spotsLeft: 3,
    level: '初學者友善 · 零基礎可參與',
    desc: '學習經典法式螺旋花腳技巧，親手搭配當季進口玫瑰、洋桔梗與尤加利葉，完成後可將親手製作的花束及專屬花器帶回家。'
  },
  {
    id: 'ws-02',
    title: '冬日聖誕永生花玻璃罩與香薰蠟燭創作班',
    date: '2026年12月13日 (星期日)',
    time: '15:00 - 17:30',
    location: '中環置地廣場旗艦店 VIP 沙龍',
    instructor: '資深永生花設計師 Clara Chan',
    price: 1280,
    spotsLeft: 2,
    level: '節日限定 · 含下午茶點',
    desc: '運用日本大地農園進口永生玫瑰、松果與肉桂，創作獨一無二的聖誕暖光玻璃罩，現場提供 TWGs 精選茗茶及法式馬卡龍。'
  },
  {
    id: 'ws-03',
    title: '現代東方劍山插花與空間美學體驗',
    date: '2026年12月19日 (星期六)',
    time: '11:00 - 13:00',
    location: '銅鑼灣利園一期精品店',
    instructor: '客席花道導師 Kenji Sato',
    price: 1150,
    spotsLeft: 5,
    level: '進階美學 · 附送黃銅劍山及陶盆',
    desc: '探索留白與線條的東方美學，學習使用傳統黃銅劍山固定木本植物與季節花卉，為香港現代家居注入禪意。'
  }
];

const INITIAL_ORDERS = [
  {
    id: 'TBHK-20261128-8841',
    date: '2026-11-28',
    status: '已送達',
    step: 4,
    total: 1680,
    recipient: '陳小姐 (Miss Chan)',
    district: '香港島 · 中西區 (半山堅道)',
    deliverySlot: '14:00 - 18:00',
    paymentMethod: 'PayMe',
    items: [
      { name: '「維港暮色」厄瓜多爾進口紅玫瑰花束', size: '經典款 (19枝)', qty: 1, price: 1680 }
    ]
  },
  {
    id: 'TBHK-20261207-9012',
    date: '2026-12-07',
    status: '專車配送中 (預計 17:30 送達)',
    step: 3,
    total: 1380,
    recipient: '林先生 (Mr. Lam)',
    district: '九龍 · 油尖旺區 (九龍站凱旋門)',
    deliverySlot: '14:00 - 18:00',
    paymentMethod: 'FPS 轉數快',
    items: [
      { name: '「星光夜曲」經典莫奈花園永生花禮盒', size: '經典方盒 (20x20cm)', qty: 1, price: 1380 }
    ]
  }
];

// ============================================================================
// 自訂藝術 SVG 插畫組件 (替代外部圖片連結，確保無斷圖且具高級藝術感)
// ============================================================================

const ProductArtIllustration = ({ type, className = "w-full h-full" }) => {
  switch (type) {
    case 'rose-bouquet':
      return (
        <svg viewBox="0 0 300 340" className={className} xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="bgRose" cx="50%" cy="40%" r="65%">
              <stop offset="0%" stopColor="#2D1A1E" />
              <stop offset="100%" stopColor="#121A15" />
            </radialGradient>
            <radialGradient id="petalRed" cx="35%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#A61C30" />
              <stop offset="60%" stopColor="#6E0D1B" />
              <stop offset="100%" stopColor="#3B040C" />
            </radialGradient>
          </defs>
          <rect width="300" height="340" fill="url(#bgRose)" />
          {/* Wrapping Paper */}
          <polygon points="150,310 65,140 235,140" fill="#1B3022" stroke="#C5A059" strokeWidth="1.5" />
          <polygon points="150,310 85,155 215,155" fill="#243E2C" />
          {/* Foliage */}
          <ellipse cx="100" cy="125" rx="28" ry="14" transform="rotate(-35 100 125)" fill="#2E4A36" />
          <ellipse cx="200" cy="125" rx="28" ry="14" transform="rotate(35 200 125)" fill="#2E4A36" />
          <ellipse cx="150" cy="95" rx="22" ry="12" fill="#3B5E45" />
          {/* Roses */}
          {[
            { cx: 150, cy: 130, r: 32 },
            { cx: 115, cy: 145, r: 27 },
            { cx: 185, cy: 145, r: 27 },
            { cx: 130, cy: 110, r: 25 },
            { cx: 170, cy: 110, r: 25 },
            { cx: 150, cy: 162, r: 26 }
          ].map((rose, idx) => (
            <g key={idx}>
              <circle cx={rose.cx} cy={rose.cy} r={rose.r} fill="url(#petalRed)" stroke="#C5A059" strokeWidth="0.5" />
              <path
                d={`M ${rose.cx - rose.r * 0.4} ${rose.cy} Q ${rose.cx} ${rose.cy - rose.r * 0.5} ${rose.cx + rose.r * 0.4} ${rose.cy} Q ${rose.cx} ${rose.cy + rose.r * 0.4} ${rose.cx - rose.r * 0.25} ${rose.cy}`}
                fill="none"
                stroke="#D94E64"
                strokeWidth="1.5"
                opacity="0.75"
              />
            </g>
          ))}
          {/* Silk Ribbon */}
          <path d="M128,235 Q150,245 172,235" stroke="#C5A059" strokeWidth="5" fill="none" />
          <path d="M150,240 L132,285 M150,240 L168,285" stroke="#C5A059" strokeWidth="3.5" strokeLinecap="round" />
          <text x="150" y="325" textAnchor="middle" fill="#C5A059" fontSize="9" letterSpacing="3" fontFamily="serif">THE BEAST HONG KONG</text>
        </svg>
      );

    case 'white-bouquet':
      return (
        <svg viewBox="0 0 300 340" className={className} xmlns="http://www.w3.org/2000/svg">
          <rect width="300" height="340" fill="#EAE6DF" />
          <polygon points="150,310 70,145 230,145" fill="#D5CEC2" stroke="#1B3022" strokeWidth="1" />
          <ellipse cx="95" cy="130" rx="32" ry="12" transform="rotate(-30 95 130)" fill="#4A6B53" />
          <ellipse cx="205" cy="130" rx="32" ry="12" transform="rotate(30 205 130)" fill="#4A6B53" />
          <ellipse cx="120" cy="95" rx="24" ry="10" transform="rotate(-15 120 95)" fill="#688B71" />
          <ellipse cx="180" cy="95" rx="24" ry="10" transform="rotate(15 180 95)" fill="#688B71" />
          {[
            { cx: 150, cy: 132, r: 30 },
            { cx: 114, cy: 145, r: 25 },
            { cx: 186, cy: 145, r: 25 },
            { cx: 132, cy: 112, r: 23 },
            { cx: 168, cy: 112, r: 23 }
          ].map((f, i) => (
            <g key={i}>
              <circle cx={f.cx} cy={f.cy} r={f.r} fill="#FAF9F5" stroke="#D8D2C5" strokeWidth="1.5" />
              <circle cx={f.cx} cy={f.cy} r={f.r * 0.45} fill="#EFECE4" />
            </g>
          ))}
          <path d="M128,235 Q150,244 172,235" stroke="#1B3022" strokeWidth="5" fill="none" />
          <path d="M150,240 L135,280 M150,240 L165,280" stroke="#1B3022" strokeWidth="3" />
          <text x="150" y="325" textAnchor="middle" fill="#1B3022" fontSize="9" letterSpacing="3" fontFamily="serif">THE PEAK MIST</text>
        </svg>
      );

    case 'preserved-box':
      return (
        <svg viewBox="0 0 300 340" className={className} xmlns="http://www.w3.org/2000/svg">
          <rect width="300" height="340" fill="#1C2420" />
          {/* Luxury Velvet Box */}
          <rect x="65" y="125" width="170" height="145" rx="4" fill="#14261B" stroke="#C5A059" strokeWidth="2" />
          <rect x="75" y="135" width="150" height="125" fill="#1B3022" />
          {/* Flowers inside box */}
          {[
            { cx: 115, cy: 165, c: '#9E4763' },
            { cx: 150, cy: 165, c: '#B86B82' },
            { cx: 185, cy: 165, c: '#8A3B54' },
            { cx: 115, cy: 200, c: '#C48497' },
            { cx: 150, cy: 200, c: '#9E4763' },
            { cx: 185, cy: 200, c: '#B86B82' },
            { cx: 115, cy: 235, c: '#8A3B54' },
            { cx: 150, cy: 235, c: '#C48497' },
            { cx: 185, cy: 235, c: '#9E4763' }
          ].map((b, i) => (
            <g key={i}>
              <circle cx={b.cx} cy={b.cy} r="17" fill={b.c} stroke="#D9A7B5" strokeWidth="0.7" />
              <circle cx={b.cx} cy={b.cy} r="8" fill="#6E283E" opacity="0.6" />
            </g>
          ))}
          {/* Gold Plaque */}
          <rect x="115" y="254" width="70" height="12" fill="#C5A059" />
          <text x="150" y="263" textAnchor="middle" fill="#14261B" fontSize="7" fontWeight="bold" letterSpacing="1.5">THE BEAST</text>
        </svg>
      );

    case 'glass-dome':
      return (
        <svg viewBox="0 0 300 340" className={className} xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="warmGlow" cx="50%" cy="55%" r="50%">
              <stop offset="0%" stopColor="#F6D365" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#141414" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="300" height="340" fill="#141414" />
          <circle cx="150" cy="180" r="110" fill="url(#warmGlow)" />
          {/* Glass Dome */}
          <path d="M90,260 L90,145 A60,60 0 0,1 210,145 L210,260 Z" fill="#FFFFFF" fillOpacity="0.08" stroke="#C5A059" strokeWidth="1.5" />
          {/* Wooden Base */}
          <rect x="80" y="260" width="140" height="22" rx="4" fill="#4A2E1B" stroke="#C5A059" strokeWidth="1" />
          {/* Stem & Leaf */}
          <path d="M150,260 L150,165" stroke="#2E5A36" strokeWidth="4" />
          <ellipse cx="136" cy="215" rx="14" ry="6" transform="rotate(-25 136 215)" fill="#2E5A36" />
          {/* Enchanted Rose */}
          <circle cx="150" cy="155" r="24" fill="#B2182B" />
          <circle cx="150" cy="155" r="13" fill="#7A0B18" />
          {/* Fairy Lights */}
          <circle cx="115" cy="180" r="2" fill="#FFE885" />
          <circle cx="185" cy="195" r="2.5" fill="#FFE885" />
          <circle cx="125" cy="235" r="2" fill="#FFE885" />
          <circle cx="178" cy="145" r="2" fill="#FFE885" />
        </svg>
      );

    case 'diffuser':
      return (
        <svg viewBox="0 0 300 340" className={className} xmlns="http://www.w3.org/2000/svg">
          <rect width="300" height="340" fill="#F2EFE9" />
          {/* Reeds */}
          <line x1="150" y1="155" x2="105" y2="55" stroke="#1C1C1C" strokeWidth="2.5" />
          <line x1="150" y1="155" x2="132" y2="48" stroke="#1C1C1C" strokeWidth="2.5" />
          <line x1="150" y1="155" x2="155" y2="45" stroke="#1C1C1C" strokeWidth="2.5" />
          <line x1="150" y1="155" x2="178" y2="52" stroke="#1C1C1C" strokeWidth="2.5" />
          <line x1="150" y1="155" x2="198" y2="65" stroke="#1C1C1C" strokeWidth="2.5" />
          {/* Bottle Neck */}
          <rect x="136" y="135" width="28" height="22" fill="#C5A059" />
          {/* Emerald Glass Bottle */}
          <rect x="102" y="157" width="96" height="125" rx="8" fill="#1B3022" />
          {/* Label */}
          <rect x="116" y="182" width="68" height="76" fill="#F9F8F6" stroke="#C5A059" strokeWidth="1" />
          <text x="150" y="210" textAnchor="middle" fill="#1B3022" fontSize="8" fontWeight="bold" letterSpacing="1">THE BEAST</text>
          <text x="150" y="226" textAnchor="middle" fill="#666" fontSize="6">WHITE PEACH</text>
          <text x="150" y="236" textAnchor="middle" fill="#666" fontSize="6">OOLONG</text>
        </svg>
      );

    case 'vase':
      return (
        <svg viewBox="0 0 300 340" className={className} xmlns="http://www.w3.org/2000/svg">
          <rect width="300" height="340" fill="#E6E1D8" />
          <path d="M125,95 L175,95 L165,130 C205,165 205,245 175,280 L125,280 C95,245 95,165 135,130 Z" fill="#B88646" fillOpacity="0.85" stroke="#8C5E24" strokeWidth="1.5" />
          <path d="M115,195 Q150,215 185,185" stroke="#F6E299" strokeWidth="3" fill="none" opacity="0.8" />
          <path d="M112,225 Q150,240 188,215" stroke="#F6E299" strokeWidth="2" fill="none" opacity="0.6" />
          <text x="150" y="312" textAnchor="middle" fill="#5C4033" fontSize="9" letterSpacing="2">ARTISAN GLASS</text>
        </svg>
      );

    case 'opening-stand':
      return (
        <svg viewBox="0 0 300 340" className={className} xmlns="http://www.w3.org/2000/svg">
          <rect width="300" height="340" fill="#1D2621" />
          {/* Wooden Tripod Stand */}
          <line x1="150" y1="120" x2="105" y2="305" stroke="#8B6B43" strokeWidth="5" />
          <line x1="150" y1="120" x2="195" y2="305" stroke="#8B6B43" strokeWidth="5" />
          <line x1="150" y1="120" x2="150" y2="310" stroke="#6E5230" strokeWidth="5" />
          {/* Lush Foliage & Gold/Red Blooms */}
          <ellipse cx="150" cy="135" rx="75" ry="55" fill="#284231" />
          <circle cx="120" cy="120" r="20" fill="#D4AF37" />
          <circle cx="155" cy="110" r="22" fill="#A61C30" />
          <circle cx="182" cy="130" r="19" fill="#E6C27A" />
          <circle cx="135" cy="150" r="18" fill="#8C1425" />
          <circle cx="168" cy="155" r="20" fill="#D4AF37" />
          {/* Calligraphy Plaque */}
          <rect x="180" y="65" width="38" height="95" fill="#14261B" stroke="#C5A059" strokeWidth="1.5" />
          <text x="199" y="92" textAnchor="middle" fill="#C5A059" fontSize="10" writingMode="tb">駿業宏開</text>
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 300 340" className={className} xmlns="http://www.w3.org/2000/svg">
          <rect width="300" height="340" fill="#F5EFEF" />
          {/* Woven Basket */}
          <path d="M85,185 L215,185 L195,275 L105,275 Z" fill="#B58E63" stroke="#8A6640" strokeWidth="1.5" />
          <path d="M105,185 A45,65 0 0,1 195,185" fill="none" stroke="#8A6640" strokeWidth="4" />
          {/* Peonies & Carnations */}
          <circle cx="120" cy="168" r="24" fill="#E89EB0" />
          <circle cx="152" cy="160" r="28" fill="#D97B93" />
          <circle cx="182" cy="170" r="23" fill="#F2B8C6" />
          <circle cx="136" cy="180" r="20" fill="#C9647E" />
          <circle cx="168" cy="180" r="20" fill="#E89EB0" />
        </svg>
      );
  }
};

// ============================================================================
// 主應用程式組件 (THE BEAST HONG KONG - 15+ 完整獨立頁面視圖)
// ============================================================================

export default function App() {
  // 當前頁面狀態 (支援 15 個以上獨立視圖)
  const [currentView, setCurrentView] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState(INITIAL_PRODUCTS[0]);
  const [selectedSizeIndex, setSelectedSizeIndex] = useState(0);
  const [giftCardMessage, setGiftCardMessage] = useState('');
  const [productQty, setProductQty] = useState(1);

  // 商品篩選與排序狀態
  const [subFilter, setSubFilter] = useState('全部');
  const [sortBy, setSortBy] = useState('featured');
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearchBar, setShowSearchBar] = useState(false);

  // 購物車狀態 (預設放入一項商品方便展示)
  const [cart, setCart] = useState([
    {
      cartItemId: 'init-1',
      product: INITIAL_PRODUCTS[0],
      sizeLabel: INITIAL_PRODUCTS[0].sizes[0].label,
      unitPrice: INITIAL_PRODUCTS[0].price,
      qty: 1,
      cardNote: '祝我們在維港畔的第三個週年快樂！Love, Alex'
    }
  ]);

  // 收藏清單狀態
  const [wishlist, setWishlist] = useState(['tb-hk-001', 'tb-hk-003']);

  // 會員與訂單狀態
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [memberInfo, setMemberInfo] = useState({
    name: '陳嘉欣 (Jessica Chan)',
    tier: '黑卡尊貴會員 (Black Tier)',
    points: 3480,
    phone: '+852 9123 4567',
    email: 'jessica.chan@hk-luxury.com'
  });
  const [orders, setOrders] = useState(INITIAL_ORDERS);

  // 結帳表單狀態
  const [checkoutForm, setCheckoutForm] = useState({
    senderName: '陳嘉欣',
    senderPhone: '91234567',
    recipientName: '',
    recipientPhone: '',
    region: '香港島',
    district: '中西區 (中環 / 半山 / 上環)',
    address: '',
    deliveryDate: '2026-12-08',
    deliverySlot: '10:00 - 14:00 (上午時段)',
    paymentMethod: 'PayMe'
  });
  const [lastCompletedOrder, setLastCompletedOrder] = useState(null);

  // 互動反饋 Toast 提示 (取代 alert)
  const [toastMessage, setToastMessage] = useState(null);

  // 手機版選單開關
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // 首頁輪播索引
  const [heroSlide, setHeroSlide] = useState(0);

  // 顯示柔和提示訊息
  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  };

  // 頁面切換輔助函數 (自動捲動至頂部)
  const navigateTo = (viewName, extraFilter = '全部') => {
    setCurrentView(viewName);
    setSubFilter(extraFilter);
    setSortBy('featured');
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // 進入商品詳情頁 (視圖 #7)
  const openProductDetail = (product) => {
    setSelectedProduct(product);
    setSelectedSizeIndex(0);
    setProductQty(1);
    setGiftCardMessage('');
    setCurrentView('product-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // 加入購物車
  const handleAddToCart = (product, sizeIdx = 0, qty = 1, note = '') => {
    const chosenSize = product.sizes[sizeIdx] || product.sizes[0];
    const finalPrice = product.price + chosenSize.priceMod;
    const newItem = {
      cartItemId: `${product.id}-${chosenSize.label}-${Date.now()}`,
      product,
      sizeLabel: chosenSize.label,
      unitPrice: finalPrice,
      qty,
      cardNote: note.trim() || '（未填寫心意卡留言）'
    };
    setCart(prev => [...prev, newItem]);
    triggerToast(`已將「${product.name}」加入購物袋`);
  };

  // 切換收藏狀態
  const toggleWishlist = (productId, productName) => {
    setWishlist(prev => {
      if (prev.includes(productId)) {
        triggerToast(`已從心願清單移除「${productName}」`);
        return prev.filter(id => id !== productId);
      } else {
        triggerToast(`已收藏「${productName}」至心願清單`);
        return [...prev, productId];
      }
    });
  };

  // 購物車金額計算
  const cartSubtotal = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
  }, [cart]);

  const shippingFee = useMemo(() => {
    if (cartSubtotal === 0) return 0;
    if (checkoutForm.region === '離島及偏遠地區 (東涌/愉景灣/赤柱)') return 150;
    return cartSubtotal >= 800 ? 0 : 80;
  }, [cartSubtotal, checkoutForm.region]);

  const cartTotalCount = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.qty, 0);
  }, [cart]);

  // 提交訂單
  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (!checkoutForm.recipientName || !checkoutForm.address) {
      triggerToast('請完整填寫收花人姓名及香港詳細送貨地址');
      return;
    }
    const newOrder = {
      id: `TBHK-20261207-${Math.floor(1000 + Math.random() * 9000)}`,
      date: '2026-12-07',
      status: '訂單已確認 · 花藝師準備中',
      step: 1,
      total: cartSubtotal + shippingFee,
      recipient: `${checkoutForm.recipientName} (${checkoutForm.recipientPhone || '已保密'})`,
      district: `${checkoutForm.region} · ${checkoutForm.district}`,
      deliverySlot: `${checkoutForm.deliveryDate} ${checkoutForm.deliverySlot}`,
      paymentMethod: checkoutForm.paymentMethod,
      items: cart.map(c => ({
        name: c.product.name,
        size: c.sizeLabel,
        qty: c.qty,
        price: c.unitPrice
      }))
    };
    setOrders(prev => [newOrder, ...prev]);
    setLastCompletedOrder(newOrder);
    setCart([]);
    navigateTo('order-success');
  };

  // 首頁輪播自動切換
  const HERO_SLIDES = [
    {
      subtitle: 'THE BEAST HONG KONG · 2026 冬季限定系列',
      title: '維港暮色與絲絨玫瑰的詩篇',
      desc: '嚴選海拔 2,800 米厄瓜多爾頂級玫瑰，為香港冬日獻上濃烈而克制的浪漫藝術。',
      cta: '探索鮮花花束',
      targetView: 'fresh-bouquets',
      bgGradient: 'from-[#14241B] via-[#1E2E24] to-[#2B151A]'
    },
    {
      subtitle: 'ETERNAL BLOOM · 日本大地農園進口花材',
      title: '封存時間的莫奈花園永生花盒',
      desc: '歷經 108 道精密脫水保色工藝，無懼香港潮濕氣候，讓愛意長久綻放三年。',
      cta: '選購永生花禮盒',
      targetView: 'preserved-flowers',
      bgGradient: 'from-[#1C1C1C] via-[#262024] to-[#1B3022]'
    },
    {
      subtitle: 'FLAGSHIP BOUTIQUES · 中環置地廣場 / 尖沙咀 K11 MUSEA',
      title: '走進香港城市中心的秘密植物學藏書閣',
      desc: '預約週末法式花藝工作坊，或親臨門市體驗全線格拉斯調香師居室香氛。',
      cta: '查看香港門市指南',
      targetView: 'hk-boutiques',
      bgGradient: 'from-[#1B3022] via-[#24382B] to-[#332B1D]'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroSlide(prev => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  // ==========================================================================
  // 共用元件：商品卡片 (ProductCard)
  // ==========================================================================
  const ProductCard = ({ product }) => {
    const isWished = wishlist.includes(product.id);
    return (
      <div className="group bg-white border border-[#E6E2DA] rounded-sm overflow-hidden flex flex-col transition-all duration-500 hover:shadow-xl hover:border-[#C5A059]">
        {/* 藝術插畫縮圖區 */}
        <div
          onClick={() => openProductDetail(product)}
          className="relative aspect-[4/4.5] overflow-hidden cursor-pointer bg-[#F4F1EA]"
        >
          <div className="w-full h-full transition-transform duration-700 group-hover:scale-105">
            <ProductArtIllustration type={product.svgType} />
          </div>

          {product.tag && (
            <span className="absolute top-3 left-3 bg-[#1B3022] text-[#C5A059] text-xs px-2.5 py-1 tracking-widest border border-[#C5A059]/40">
              {product.tag}
            </span>
          )}

          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleWishlist(product.id, product.name);
            }}
            aria-label="收藏商品"
            className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-[#1C1C1C] hover:text-[#9E1B32] transition shadow-sm"
          >
            <Heart className={`w-4 h-4 ${isWished ? 'fill-[#9E1B32] text-[#9E1B32]' : ''}`} />
          </button>

          <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/70 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex justify-center">
            <span className="text-white text-xs tracking-widest flex items-center gap-1">
              點擊鑑賞花語與尺寸 <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>

        {/* 商品資訊區 */}
        <div className="p-5 flex-1 flex flex-col justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-widest text-[#8C7A5B] mb-1">
              {product.subCategory}
            </p>
            <h3
              onClick={() => openProductDetail(product)}
              className="text-base font-serif text-[#1C1C1C] group-hover:text-[#1B3022] cursor-pointer leading-snug mb-2"
            >
              {product.name}
            </h3>
            <p className="text-xs text-stone-500 line-clamp-2 mb-4 leading-relaxed">
              {product.story}
            </p>
          </div>

          <div className="pt-3 border-t border-stone-100 flex items-center justify-between">
            <div>
              <span className="text-base font-semibold text-[#1B3022]">
                HK$ {product.price.toLocaleString()}
              </span>
              {product.originalPrice && (
                <span className="text-xs text-stone-400 line-through ml-2">
                  HK$ {product.originalPrice.toLocaleString()}
                </span>
              )}
            </div>
            <button
              onClick={() => handleAddToCart(product, 0, 1)}
              className="px-3.5 py-2 bg-[#1B3022] text-[#F9F8F6] text-xs tracking-wider hover:bg-[#2B4935] transition flex items-center gap-1.5 rounded-sm"
            >
              <ShoppingBag className="w-3.5 h-3.5 text-[#C5A059]" />
              加入購物袋
            </button>
          </div>
        </div>
      </div>
    );
  };

  // ==========================================================================
  // 共用元件：商品分類目錄頁 (用於視圖 #2, #3, #4, #5)
  // ==========================================================================
  const CatalogSectionView = ({ title, englishTitle, description, filterFn, subCategories }) => {
    const filteredProducts = useMemo(() => {
      let list = INITIAL_PRODUCTS.filter(filterFn);
      if (subFilter !== '全部') {
        list = list.filter(
          p => p.subCategory === subFilter || (p.occasion && p.occasion.includes(subFilter))
        );
      }
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase();
        list = list.filter(
          p => p.name.toLowerCase().includes(q) || p.story.toLowerCase().includes(q)
        );
      }
      if (sortBy === 'price-asc') {
        list = [...list].sort((a, b) => a.price - b.price);
      } else if (sortBy === 'price-desc') {
        list = [...list].sort((a, b) => b.price - a.price);
      } else if (sortBy === 'rating') {
        list = [...list].sort((a, b) => b.rating - a.rating);
      }
      return list;
    }, [filterFn, subFilter, sortBy, searchQuery]);

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* 分類頁首橫幅 */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs tracking-[0.25em] text-[#C5A059] uppercase mb-2">{englishTitle}</p>
          <h1 className="text-3xl sm:text-4xl font-serif text-[#1B3022] mb-4">{title}</h1>
          <p className="text-sm text-stone-600 leading-relaxed">{description}</p>
        </div>

        {/* 篩選與排序工具列 */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-6 mb-8 border-b border-[#E6E2DA]">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {['全部', ...subCategories].map(cat => (
              <button
                key={cat}
                onClick={() => setSubFilter(cat)}
                className={`px-4 py-1.5 text-xs tracking-wider rounded-full transition ${
                  subFilter === cat
                    ? 'bg-[#1B3022] text-[#C5A059] font-medium'
                    : 'bg-[#F0ECE3] text-stone-700 hover:bg-[#E4DEC9]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs text-stone-500">共 {filteredProducts.length} 款作品</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="text-xs bg-white border border-[#D8D2C5] px-3 py-2 rounded-sm text-[#1C1C1C] focus:outline-none focus:border-[#1B3022]"
            >
              <option value="featured">推薦排序</option>
              <option value="price-asc">價格：由低至高 (HK$)</option>
              <option value="price-desc">價格：由高至低 (HK$)</option>
              <option value="rating">顧客最高評價</option>
            </select>
          </div>
        </div>

        {/* 商品網格 */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 bg-white border border-[#E6E2DA] rounded-sm">
            <Flower2 className="w-10 h-10 text-[#C5A059] mx-auto mb-3" />
            <p className="text-stone-600 mb-4">暫時找不到符合條件的花藝作品</p>
            <button
              onClick={() => { setSubFilter('全部'); setSearchQuery(''); }}
              className="px-5 py-2 bg-[#1B3022] text-white text-xs tracking-widest"
            >
              重設篩選條件
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map(prod => (
              <ProductCard key={prod.id} product={prod} />
            ))}
          </div>
        )}
      </div>
    );
  };

  // ==========================================================================
  // 獨立表單視圖組件：企業與婚禮花藝查詢 (視圖 #6)
  // ==========================================================================
  const BespokeEventsView = () => {
    const [inquirySubmitted, setInquirySubmitted] = useState(false);
    const [eventType, setEventType] = useState('奢華婚禮宴會佈置');
    const [venue, setVenue] = useState('');
    const [contactPerson, setContactPerson] = useState('');
    const [contactPhone, setContactPhone] = useState('');

    const handleSubmitInquiry = (e) => {
      e.preventDefault();
      if (!contactPerson || !contactPhone) {
        triggerToast('請填寫聯絡人姓名及香港聯絡電話');
        return;
      }
      setInquirySubmitted(true);
      triggerToast('您的高級訂製查詢已提交，專屬花藝顧問將於 24 小時內致電聯絡');
    };

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <p className="text-xs tracking-[0.25em] text-[#C5A059] uppercase mb-2">BESPOKE & CORPORATE EVENTS</p>
          <h1 className="text-3xl sm:text-4xl font-serif text-[#1B3022] mb-4">企業空間美學與奢華婚禮花藝</h1>
          <p className="text-sm text-stone-600 leading-relaxed">
            從香港四季酒店、瑰麗酒店的殿堂級婚禮盛典，到中環甲級寫字樓與奢侈品牌發佈會，野獸派花藝團隊為每一個重要時刻締造無可複製的藝術場景。
          </p>
        </div>

        {/* 三大訂製方案展示 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {[
            {
              title: '殿堂級婚禮花藝設計',
              subtitle: 'Haute Couture Wedding',
              price: 'HK$ 38,000 起',
              desc: '涵蓋新娘手捧花、婚宴主桌大型懸浮裝置、迎賓花牆及證婚拱門。專人實地視察場地（包括 Rosewood、Four Seasons、The Peninsula 等）。',
              highlights: ['1對1 資深婚禮花藝總監跟進', '3D 空間花藝效果圖預覽', '當日凌晨新鮮空運進口花材搭建']
            },
            {
              title: '企業每週鮮花訂閱計劃',
              subtitle: 'Corporate Weekly Floral',
              price: 'HK$ 4,800 / 月起',
              desc: '為中環、金鐘及尖沙咀企業大堂、貴賓接待室及高級餐廳提供每週定期更換鮮花與花器租借服務。',
              highlights: ['每週一清晨專人上門更換及養護', '免費提供設計師藝術花瓶輪換', '可開立香港公司正式發票及月結']
            },
            {
              title: '奢華品牌活動與晚宴佈置',
              subtitle: 'Brand Launch & Gala Dinner',
              price: 'HK$ 25,000 起',
              desc: '曾與多個國際珠寶、高訂時裝及私人銀行合作，根據品牌基因定制專屬色系與香氛空間體驗。',
              highlights: ['特快 48 小時緊急策劃團隊', '可搭配客製化品牌絲帶與香氛伴手禮', '全港九新界場地搭建及撤場服務']
            }
          ].map((plan, idx) => (
            <div key={idx} className="bg-white border border-[#E6E2DA] p-8 flex flex-col justify-between hover:border-[#C5A059] transition">
              <div>
                <p className="text-xs text-[#C5A059] tracking-widest uppercase mb-1">{plan.subtitle}</p>
                <h3 className="text-xl font-serif text-[#1B3022] mb-2">{plan.title}</h3>
                <p className="text-lg font-semibold text-[#8C7A5B] mb-4">{plan.price}</p>
                <p className="text-sm text-stone-600 leading-relaxed mb-6">{plan.desc}</p>
                <ul className="space-y-2.5 mb-8">
                  {plan.highlights.map((h, i) => (
                    <li key={i} className="text-xs text-stone-700 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#1B3022] shrink-0" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
              <a
                href="#bespoke-form"
                className="w-full py-3 text-center border border-[#1B3022] text-[#1B3022] text-xs tracking-widest hover:bg-[#1B3022] hover:text-white transition"
              >
                預約專屬顧問諮詢
              </a>
            </div>
          ))}
        </div>

        {/* 線上查詢表單 */}
        <div id="bespoke-form" className="bg-[#1B3022] text-[#F9F8F6] p-8 sm:p-12 rounded-sm max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-serif text-[#C5A059] mb-2">高級訂製花藝線上預約表單</h2>
            <p className="text-xs text-stone-300">填寫以下資料，我們的香港專案策劃師將於 1 個工作天內與您聯繫</p>
          </div>

          {inquirySubmitted ? (
            <div className="bg-white/10 border border-[#C5A059] p-8 text-center rounded-sm">
              <CheckCircle2 className="w-12 h-12 text-[#C5A059] mx-auto mb-3" />
              <h3 className="text-xl font-serif mb-2">感謝您的垂詢，{contactPerson}</h3>
              <p className="text-sm text-stone-200 mb-6">
                我們已收到您關於「{eventType}」的訂製需求，顧問團隊將致電 {contactPhone} 為您安排一對一會議。
              </p>
              <button
                onClick={() => setInquirySubmitted(false)}
                className="px-6 py-2.5 bg-[#C5A059] text-[#1B3022] text-xs font-semibold tracking-widest"
              >
                提交另一項查詢
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmitInquiry} className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs text-stone-300 mb-2">服務類型 *</label>
                <select
                  value={eventType}
                  onChange={(e) => setEventType(e.target.value)}
                  className="w-full bg-[#122117] border border-[#C5A059]/40 px-4 py-3 text-sm text-white focus:outline-none focus:border-[#C5A059]"
                >
                  <option>奢華婚禮宴會佈置</option>
                  <option>企業每週鮮花訂閱計劃</option>
                  <option>品牌發佈會 / 畫廊開幕酒會</option>
                  <option>私人遊艇 / 豪宅派對花藝</option>
                </select>
              </div>
              <div>
                <label className="block text-xs text-stone-300 mb-2">預計舉行日期 / 開始月份</label>
                <input
                  type="date"
                  defaultValue="2027-02-14"
                  className="w-full bg-[#122117] border border-[#C5A059]/40 px-4 py-3 text-sm text-white focus:outline-none focus:border-[#C5A059]"
                />
              </div>
              <div>
                <label className="block text-xs text-stone-300 mb-2">聯絡人姓名 / 稱謂 *</label>
                <input
                  type="text"
                  required
                  placeholder="例如：黃小姐 / Mr. Wong"
                  value={contactPerson}
                  onChange={(e) => setContactPerson(e.target.value)}
                  className="w-full bg-[#122117] border border-[#C5A059]/40 px-4 py-3 text-sm text-white placeholder-stone-500 focus:outline-none focus:border-[#C5A059]"
                />
              </div>
              <div>
                <label className="block text-xs text-stone-300 mb-2">香港聯絡電話 / WhatsApp *</label>
                <input
                  type="tel"
                  required
                  placeholder="+852 9XXX XXXX"
                  value={contactPhone}
                  onChange={(e) => setContactPhone(e.target.value)}
                  className="w-full bg-[#122117] border border-[#C5A059]/40 px-4 py-3 text-sm text-white placeholder-stone-500 focus:outline-none focus:border-[#C5A059]"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs text-stone-300 mb-2">場地名稱及初步構思（如：尖沙咀瑰麗酒店 / 中環 IFC）</label>
                <textarea
                  rows="3"
                  placeholder="請簡述活動場地、預期預算或偏好的色系風格..."
                  value={venue}
                  onChange={(e) => setVenue(e.target.value)}
                  className="w-full bg-[#122117] border border-[#C5A059]/40 px-4 py-3 text-sm text-white placeholder-stone-500 focus:outline-none focus:border-[#C5A059]"
                />
              </div>
              <div className="sm:col-span-2 text-center">
                <button
                  type="submit"
                  className="px-10 py-3.5 bg-[#C5A059] text-[#1B3022] text-xs font-bold tracking-[0.2em] hover:bg-[#D4B36E] transition"
                >
                  提交訂製花藝查詢
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    );
  };

  // ==========================================================================
  // 獨立視圖組件：花藝工作坊報名 (視圖 #10)
  // ==========================================================================
  const WorkshopsView = () => {
    const [bookedIds, setBookedIds] = useState([]);
    const [selectedWs, setSelectedWs] = useState(null);
    const [studentName, setStudentName] = useState('');
    const [studentPhone, setStudentPhone] = useState('');

    const handleConfirmBooking = (e) => {
      e.preventDefault();
      if (!studentName || !studentPhone) {
        triggerToast('請填寫學員姓名及聯絡電話');
        return;
      }
      setBookedIds(prev => [...prev, selectedWs.id]);
      triggerToast(`成功報名「${selectedWs.title}」！確認短訊已發送至 ${studentPhone}`);
      setSelectedWs(null);
      setStudentName('');
      setStudentPhone('');
    };

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs tracking-[0.25em] text-[#C5A059] uppercase mb-2">THE BEAST FLORAL ACADEMY</p>
          <h1 className="text-3xl sm:text-4xl font-serif text-[#1B3022] mb-4">香港週末花藝美學工作坊</h1>
          <p className="text-sm text-stone-600 leading-relaxed">
            在繁忙的都市節奏中偷得浮生半日閒。於中環置地廣場及尖沙咀 K11 MUSEA 藝術空間內，跟隨國際認證花藝師學習色彩搭配與插花技藝。
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {WORKSHOPS_DATA.map(ws => {
            const isBooked = bookedIds.includes(ws.id);
            return (
              <div key={ws.id} className="bg-white border border-[#E6E2DA] p-7 flex flex-col justify-between hover:border-[#C5A059] transition">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs bg-[#1B3022] text-[#C5A059] px-3 py-1">{ws.level}</span>
                    <span className="text-xs font-medium text-[#9E1B32]">
                      {isBooked ? '已預留名額' : `僅餘 ${ws.spotsLeft} 個名額`}
                    </span>
                  </div>
                  <h3 className="text-xl font-serif text-[#1B3022] mb-3">{ws.title}</h3>
                  <div className="space-y-2 text-xs text-stone-600 mb-5 bg-[#F9F8F6] p-4 rounded-sm">
                    <p className="flex items-center gap-2"><Calendar className="w-4 h-4 text-[#C5A059]" /> {ws.date} · {ws.time}</p>
                    <p className="flex items-center gap-2"><MapPin className="w-4 h-4 text-[#C5A059]" /> {ws.location}</p>
                    <p className="flex items-center gap-2"><Award className="w-4 h-4 text-[#C5A059]" /> {ws.instructor}</p>
                  </div>
                  <p className="text-sm text-stone-600 leading-relaxed mb-6">{ws.desc}</p>
                </div>

                <div className="pt-4 border-t border-stone-100 flex items-center justify-between">
                  <div>
                    <span className="text-xs text-stone-400 block">每位學費（含花材及工具）</span>
                    <span className="text-lg font-bold text-[#1B3022]">HK$ {ws.price}</span>
                  </div>
                  <button
                    disabled={isBooked}
                    onClick={() => setSelectedWs(ws)}
                    className={`px-5 py-2.5 text-xs tracking-widest transition ${
                      isBooked
                        ? 'bg-stone-200 text-stone-500 cursor-not-allowed'
                        : 'bg-[#1B3022] text-white hover:bg-[#2C4B36]'
                    }`}
                  >
                    {isBooked ? '已完成報名' : '立即線上報名'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* 報名預約互動彈窗 */}
        {selectedWs && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
            <div className="bg-white max-w-md w-full p-7 border border-[#C5A059] shadow-2xl relative">
              <button
                onClick={() => setSelectedWs(null)}
                className="absolute top-4 right-4 text-stone-400 hover:text-stone-800"
              >
                <X className="w-5 h-5" />
              </button>
              <p className="text-xs text-[#C5A059] tracking-widest uppercase mb-1">WORKSHOP RESERVATION</p>
              <h3 className="text-xl font-serif text-[#1B3022] mb-2">{selectedWs.title}</h3>
              <p className="text-xs text-stone-500 mb-5">{selectedWs.date} · {selectedWs.location}</p>
              <form onSubmit={handleConfirmBooking} className="space-y-4">
                <div>
                  <label className="block text-xs text-stone-700 mb-1">參加者姓名 *</label>
                  <input
                    type="text"
                    required
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder="請輸入中英文全名"
                    className="w-full border border-stone-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#1B3022]"
                  />
                </div>
                <div>
                  <label className="block text-xs text-stone-700 mb-1">香港手提電話 (接收電子入場券) *</label>
                  <input
                    type="tel"
                    required
                    value={studentPhone}
                    onChange={(e) => setStudentPhone(e.target.value)}
                    placeholder="+852 9XXX XXXX"
                    className="w-full border border-stone-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#1B3022]"
                  />
                </div>
                <div className="bg-[#F9F8F6] p-3 text-xs text-stone-600 flex justify-between">
                  <span>應付學費（現場或轉數快支付）</span>
                  <span className="font-bold text-[#1B3022]">HK$ {selectedWs.price}</span>
                </div>
                <button
                  type="submit"
                  className="w-full py-3 bg-[#1B3022] text-[#C5A059] text-xs font-bold tracking-widest hover:bg-[#2A4734]"
                >
                  確認預留席位
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    );
  };

  // ==========================================================================
  // 頁面導覽列 (HEADER - 支援桌面與手機響應式)
  // ==========================================================================
  const NAV_ITEMS = [
    { id: 'home', label: '首頁' },
    { id: 'fresh-bouquets', label: '鮮花花束' },
    { id: 'preserved-flowers', label: '永生花禮盒' },
    { id: 'fragrance-vases', label: '花器與香氛' },
    { id: 'occasions', label: '節日與開張' },
    { id: 'bespoke-events', label: '婚禮與企業' },
    { id: 'workshops', label: '花藝工作坊' },
    { id: 'hk-boutiques', label: '香港門市' }
  ];

  return (
    <div className="min-h-screen bg-[#F9F8F6] text-[#1C1C1C] font-sans flex flex-col selection:bg-[#1B3022] selection:text-[#C5A059]">
      {/* 頂部香港本地配送公告欄 */}
      <div className="bg-[#1B3022] text-[#F9F8F6] text-[11px] sm:text-xs py-2 px-4 text-center tracking-wider border-b border-[#C5A059]/30">
        <span>香港全境專人冷鏈配送 · 購物滿 HK$800 免運費 · 下午 3:00 前下單可享港九即日送達 · 支援 PayMe / FPS 轉數快</span>
      </div>

      {/* 主導覽列 */}
      <header className="sticky top-0 z-40 bg-[#F9F8F6]/95 backdrop-blur-md border-b border-[#E6E2DA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* 手機版漢堡選單按鈕 */}
            <div className="flex items-center lg:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-[#1B3022] hover:bg-stone-200/60 rounded-sm"
                aria-label="開啟主選單"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>

            {/* 品牌標誌 (Logo) */}
            <div
              onClick={() => navigateTo('home')}
              className="cursor-pointer text-center lg:text-left flex flex-col items-center lg:items-start"
            >
              <span className="text-xl sm:text-2xl font-serif tracking-[0.22em] text-[#1B3022] font-semibold">
                THE BEAST
              </span>
              <span className="text-[10px] tracking-[0.35em] text-[#8C7A5B] uppercase">
                野獸派花店 · 香港
              </span>
            </div>

            {/* 桌面版導覽連結 */}
            <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8">
              {NAV_ITEMS.map(item => (
                <button
                  key={item.id}
                  onClick={() => navigateTo(item.id)}
                  className={`text-xs tracking-widest py-2 transition relative ${
                    currentView === item.id
                      ? 'text-[#1B3022] font-semibold after:content-[""] after:absolute after:bottom-0 after:inset-x-0 after:h-0.5 after:bg-[#C5A059]'
                      : 'text-stone-600 hover:text-[#1B3022]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            {/* 右側功能圖示列 (搜尋 / 會員 / 購物車) */}
            <div className="flex items-center space-x-2 sm:space-x-4">
              <button
                onClick={() => setShowSearchBar(!showSearchBar)}
                aria-label="搜尋花藝"
                className="p-2 text-[#1B3022] hover:text-[#C5A059] transition"
              >
                <Search className="w-5 h-5" />
              </button>

              <button
                onClick={() => navigateTo('member-center')}
                aria-label="會員中心與訂單追蹤"
                className="p-2 text-[#1B3022] hover:text-[#C5A059] transition relative"
              >
                <User className="w-5 h-5" />
                {wishlist.length > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#C5A059]" />
                )}
              </button>

              <button
                onClick={() => navigateTo('cart')}
                aria-label="購物袋"
                className="p-2 text-[#1B3022] hover:text-[#C5A059] transition relative flex items-center gap-1"
              >
                <ShoppingBag className="w-5 h-5" />
                <span className="bg-[#1B3022] text-[#C5A059] text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {cartTotalCount}
                </span>
              </button>
            </div>
          </div>

          {/* 展開式全站即時搜尋列 */}
          {showSearchBar && (
            <div className="py-3 border-t border-[#E6E2DA] flex items-center gap-3">
              <Search className="w-4 h-4 text-stone-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (currentView === 'home') navigateTo('fresh-bouquets');
                }}
                placeholder="搜尋花材或系列名稱（例如：厄瓜多爾玫瑰、永生花盒、白桃烏龍、開張花籃）..."
                className="flex-1 bg-transparent text-sm focus:outline-none text-[#1C1C1C]"
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery('')} className="text-xs text-stone-400 hover:text-stone-700">
                  清除
                </button>
              )}
              <button onClick={() => setShowSearchBar(false)} className="text-stone-400 hover:text-stone-700">
                <X className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* 手機版下拉選單 */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-[#E6E2DA] px-4 pt-3 pb-6 space-y-1 shadow-xl">
            {NAV_ITEMS.map(item => (
              <button
                key={item.id}
                onClick={() => navigateTo(item.id)}
                className={`block w-full text-left px-3 py-3 text-sm tracking-wider border-b border-stone-100 ${
                  currentView === item.id ? 'text-[#1B3022] font-bold bg-[#F9F8F6]' : 'text-stone-700'
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="pt-3 grid grid-cols-2 gap-2">
              <button
                onClick={() => navigateTo('about-us')}
                className="py-2.5 text-xs bg-[#F0ECE3] text-[#1B3022] text-center"
              >
                品牌故事
              </button>
              <button
                onClick={() => navigateTo('care-guide')}
                className="py-2.5 text-xs bg-[#F0ECE3] text-[#1B3022] text-center"
              >
                鮮花養護指南
              </button>
            </div>
          </div>
        )}
      </header>

      {/* ======================================================================
          主內容視圖路由切換區 (15+ 完整獨立頁面)
      ====================================================================== */}
      <main className="flex-1">
        {/* --------------------------------------------------------------------
            視圖 #1：首頁 (HOME)
        -------------------------------------------------------------------- */}
        {currentView === 'home' && (
          <div>
            {/* 全螢幕故事感主視覺輪播 */}
            <section className={`relative bg-gradient-to-r ${HERO_SLIDES[heroSlide].bgGradient} text-[#F9F8F6] transition-all duration-700`}>
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-32 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                <div className="lg:col-span-7 space-y-6">
                  <p className="text-xs tracking-[0.3em] text-[#C5A059] uppercase">
                    {HERO_SLIDES[heroSlide].subtitle}
                  </p>
                  <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif leading-tight">
                    {HERO_SLIDES[heroSlide].title}
                  </h1>
                  <p className="text-sm sm:text-base text-stone-300 max-w-xl leading-relaxed">
                    {HERO_SLIDES[heroSlide].desc}
                  </p>
                  <div className="pt-4 flex flex-wrap items-center gap-4">
                    <button
                      onClick={() => navigateTo(HERO_SLIDES[heroSlide].targetView)}
                      className="px-8 py-4 bg-[#C5A059] text-[#1B3022] text-xs font-bold tracking-[0.2em] hover:bg-[#D8B671] transition flex items-center gap-2"
                    >
                      {HERO_SLIDES[heroSlide].cta} <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => navigateTo('about-us')}
                      className="px-7 py-4 border border-[#F9F8F6]/40 text-[#F9F8F6] text-xs tracking-[0.2em] hover:border-[#C5A059] hover:text-[#C5A059] transition"
                    >
                      閱讀品牌故事
                    </button>
                  </div>

                  {/* 輪播指示器 */}
                  <div className="pt-8 flex items-center gap-3">
                    {HERO_SLIDES.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => setHeroSlide(idx)}
                        aria-label={`切換至第 ${idx + 1} 張主視覺`}
                        className={`h-1 transition-all duration-300 ${
                          heroSlide === idx ? 'w-12 bg-[#C5A059]' : 'w-5 bg-white/30'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* 右側藝術花束主視覺框 */}
                <div className="lg:col-span-5 flex justify-center">
                  <div className="w-72 sm:w-80 lg:w-96 aspect-[4/4.5] border border-[#C5A059]/50 p-3 bg-white/5 backdrop-blur-xs shadow-2xl">
                    <ProductArtIllustration
                      type={heroSlide === 0 ? 'rose-bouquet' : heroSlide === 1 ? 'preserved-box' : 'glass-dome'}
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* 快速分類入口 */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
              <div className="text-center mb-12">
                <p className="text-xs tracking-[0.25em] text-[#8C7A5B] uppercase mb-2">CURATED COLLECTIONS</p>
                <h2 className="text-2xl sm:text-3xl font-serif text-[#1B3022]">探索野獸派花藝美學系列</h2>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                {[
                  { title: '鮮花花束', sub: 'Fresh Bouquets', view: 'fresh-bouquets', svg: 'rose-bouquet' },
                  { title: '永生花禮盒', sub: 'Preserved Flowers', view: 'preserved-flowers', svg: 'preserved-box' },
                  { title: '花器與香氛', sub: 'Vases & Fragrance', view: 'fragrance-vases', svg: 'diffuser' },
                  { title: '節日與開張', sub: 'Occasions & Stands', view: 'occasions', svg: 'opening-stand' }
                ].map((cat, i) => (
                  <div
                    key={i}
                    onClick={() => navigateTo(cat.view)}
                    className="group cursor-pointer bg-white border border-[#E6E2DA] overflow-hidden hover:border-[#C5A059] transition"
                  >
                    <div className="aspect-square overflow-hidden">
                      <div className="w-full h-full group-hover:scale-105 transition-transform duration-500">
                        <ProductArtIllustration type={cat.svg} />
                      </div>
                    </div>
                    <div className="p-4 text-center">
                      <p className="text-[10px] tracking-widest text-[#8C7A5B] uppercase">{cat.sub}</p>
                      <h3 className="text-base font-serif text-[#1B3022] mt-0.5 group-hover:text-[#C5A059] transition">
                        {cat.title}
                      </h3>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 季節限定精選作品 */}
            <section className="bg-[#F0ECE3]/60 py-16 border-y border-[#E6E2DA]">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
                  <div>
                    <p className="text-xs tracking-[0.25em] text-[#C5A059] uppercase mb-1">HONG KONG BESTSELLERS</p>
                    <h2 className="text-2xl sm:text-3xl font-serif text-[#1B3022]">香港旗艦店季節限定精選</h2>
                  </div>
                  <button
                    onClick={() => navigateTo('fresh-bouquets')}
                    className="text-xs tracking-widest text-[#1B3022] font-semibold flex items-center gap-1 hover:text-[#C5A059]"
                  >
                    瀏覽全部作品 <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {INITIAL_PRODUCTS.slice(0, 4).map(prod => (
                    <ProductCard key={prod.id} product={prod} />
                  ))}
                </div>
              </div>
            </section>

            {/* 品牌故事精選與香港三間門市預覽 */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="bg-[#1B3022] text-[#F9F8F6] p-8 sm:p-12 rounded-sm space-y-6">
                <p className="text-xs tracking-[0.25em] text-[#C5A059] uppercase">THE STORY BEHIND THE BEAST</p>
                <h2 className="text-2xl sm:text-3xl font-serif leading-snug">
                  「每一束花，都是一封未拆封的私密情書。」
                </h2>
                <p className="text-sm text-stone-300 leading-relaxed">
                  誕生於 2011 年的野獸派（THE BEAST），最初沒有實體店，也沒有目錄，僅憑客人講述的一個故事，由花藝師即興創作出獨一無二的花束。進駐香港後，我們將這份敘事美學融入維港兩岸的都市脈絡之中。
                </p>
                <div className="pt-2 flex flex-wrap gap-4">
                  <button
                    onClick={() => navigateTo('about-us')}
                    className="px-6 py-3 bg-[#C5A059] text-[#1B3022] text-xs font-bold tracking-widest"
                  >
                    深入了解品牌故事
                  </button>
                  <button
                    onClick={() => navigateTo('care-guide')}
                    className="px-6 py-3 border border-white/30 text-white text-xs tracking-widest hover:border-[#C5A059]"
                  >
                    鮮花養護指南
                  </button>
                </div>
              </div>

              <div className="space-y-4">
                <p className="text-xs tracking-[0.25em] text-[#8C7A5B] uppercase">HONG KONG FLAGSHIP STORES</p>
                <h3 className="text-2xl font-serif text-[#1B3022] mb-4">香港三大奢華地標概念店</h3>
                {HK_BOUTIQUES.map(store => (
                  <div
                    key={store.id}
                    onClick={() => navigateTo('hk-boutiques')}
                    className="bg-white border border-[#E6E2DA] p-5 hover:border-[#C5A059] cursor-pointer transition flex items-start justify-between gap-4"
                  >
                    <div>
                      <span className="text-[11px] text-[#C5A059] font-medium">{store.district}</span>
                      <h4 className="text-base font-serif text-[#1B3022] mt-0.5">{store.name}</h4>
                      <p className="text-xs text-stone-500 mt-1">{store.address}</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-stone-400 shrink-0 mt-2" />
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* --------------------------------------------------------------------
            視圖 #2：鮮花花束 (FRESH BOUQUETS)
        -------------------------------------------------------------------- */}
        {currentView === 'fresh-bouquets' && (
          <CatalogSectionView
            title="鮮花花束系列"
            englishTitle="FRESH ARTISAN BOUQUETS"
            description="每日清晨由荷蘭阿斯米爾、厄瓜多爾及雲南高原空運抵港。每一束鮮花均由資深花藝師人手螺旋綁製，附贈保水棉及專屬心意卡。"
            filterFn={(p) => p.category === 'fresh'}
            subCategories={['日常花束', '求婚與紀念日']}
          />
        )}

        {/* --------------------------------------------------------------------
            視圖 #3：永生花禮盒 (PRESERVED FLOWERS)
        -------------------------------------------------------------------- */}
        {currentView === 'preserved-flowers' && (
          <CatalogSectionView
            title="永生花禮盒與玻璃罩"
            englishTitle="ETERNAL PRESERVED FLOWERS"
            description="嚴選日本大地農園頂級永生玫瑰，經過精密脫水、保色與定型工藝，無需澆水亦能保持鮮花般的絲絨質感長達三年。"
            filterFn={(p) => p.category === 'preserved'}
            subCategories={['經典永生花盒', '永生花玻璃罩']}
          />
        )}

        {/* --------------------------------------------------------------------
            視圖 #4：藝術花器與香氛 (VASES & HOME FRAGRANCE)
        -------------------------------------------------------------------- */}
        {currentView === 'fragrance-vases' && (
          <CatalogSectionView
            title="藝術花器與居室香氛"
            englishTitle="ARTISAN VASES & HOME FRAGRANCE"
            description="攜手法國格拉斯調香師與手工玻璃工匠，為香港現代居室打造嗅覺與視覺雙重藝術體驗。"
            filterFn={(p) => p.category === 'fragrance'}
            subCategories={['藤條香薰', '設計師花瓶']}
          />
        )}

        {/* --------------------------------------------------------------------
            視圖 #5：節日與特別場合 (OCCASIONS)
        -------------------------------------------------------------------- */}
        {currentView === 'occasions' && (
          <CatalogSectionView
            title="香港節日慶典與新店開張花籃"
            englishTitle="FESTIVE & GRAND OPENING"
            description="涵蓋情人節、母親節、聖誕限定禮遇，以及專為香港商業開幕設計的氣派雙層祝賀花籃（免費附送繁體書法賀牌）。"
            filterFn={(p) => p.category === 'occasions' || (p.occasion && p.occasion.length > 0)}
            subCategories={['情人節', '母親節', '聖誕限定', '新店開張']}
          />
        )}

        {/* --------------------------------------------------------------------
            視圖 #6：企業與婚禮花藝 (BESPOKE & EVENTS)
        -------------------------------------------------------------------- */}
        {currentView === 'bespoke-events' && <BespokeEventsView />}

        {/* --------------------------------------------------------------------
            視圖 #7：產品詳情頁 (PRODUCT DETAIL)
        -------------------------------------------------------------------- */}
        {currentView === 'product-detail' && selectedProduct && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            {/* 麵包屑導航 */}
            <nav className="flex items-center gap-2 text-xs text-stone-500 mb-8">
              <button onClick={() => navigateTo('home')} className="hover:text-[#1B3022]">首頁</button>
              <ChevronRight className="w-3.5 h-3.5" />
              <button
                onClick={() =>
                  navigateTo(
                    selectedProduct.category === 'fresh'
                      ? 'fresh-bouquets'
                      : selectedProduct.category === 'preserved'
                      ? 'preserved-flowers'
                      : selectedProduct.category === 'fragrance'
                      ? 'fragrance-vases'
                      : 'occasions'
                  )
                }
                className="hover:text-[#1B3022]"
              >
                {selectedProduct.subCategory}
              </button>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-[#1B3022] font-medium truncate">{selectedProduct.name}</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              {/* 左側藝術展示圖 */}
              <div className="lg:col-span-6">
                <div className="aspect-[4/4.5] bg-white border border-[#E6E2DA] p-4 shadow-sm">
                  <ProductArtIllustration type={selectedProduct.svgType} />
                </div>
                <div className="mt-4 grid grid-cols-3 gap-3 text-center text-xs text-stone-600">
                  <div className="bg-white p-3 border border-[#E6E2DA]">
                    <ShieldCheck className="w-4 h-4 text-[#1B3022] mx-auto mb-1" />
                    進口新鮮花材保證
                  </div>
                  <div className="bg-white p-3 border border-[#E6E2DA]">
                    <Truck className="w-4 h-4 text-[#1B3022] mx-auto mb-1" />
                    香港冷鏈專車配送
                  </div>
                  <div className="bg-white p-3 border border-[#E6E2DA]">
                    <Gift className="w-4 h-4 text-[#1B3022] mx-auto mb-1" />
                    免費燙金心意卡代寫
                  </div>
                </div>
              </div>

              {/* 右側商品規格與購買互動 */}
              <div className="lg:col-span-6 space-y-6">
                <div>
                  <p className="text-xs tracking-[0.2em] text-[#8C7A5B] uppercase mb-1">
                    {selectedProduct.englishName}
                  </p>
                  <h1 className="text-2xl sm:text-3xl font-serif text-[#1B3022] mb-2">
                    {selectedProduct.name}
                  </h1>
                  <div className="flex items-center gap-4">
                    <span className="text-2xl font-bold text-[#1B3022]">
                      HK$ {(selectedProduct.price + (selectedProduct.sizes[selectedSizeIndex]?.priceMod || 0)).toLocaleString()}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-amber-600">
                      <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
                      {selectedProduct.rating} ({selectedProduct.reviews} 則香港顧客好評)
                    </span>
                  </div>
                </div>

                {/* 花語故事 */}
                <div className="bg-[#F0ECE3]/70 p-5 border-l-2 border-[#C5A059]">
                  <h3 className="text-xs font-bold tracking-widest text-[#1B3022] uppercase mb-1.5">
                    花藝師手記 · 花語故事
                  </h3>
                  <p className="text-sm text-stone-700 leading-relaxed">{selectedProduct.story}</p>
                </div>

                {/* 尺寸規格選擇 */}
                <div>
                  <label className="block text-xs font-bold tracking-wider text-[#1B3022] mb-2.5">
                    選擇規格尺寸：
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {selectedProduct.sizes.map((sz, idx) => (
                      <button
                        key={idx}
                        onClick={() => setSelectedSizeIndex(idx)}
                        className={`p-3.5 text-left border transition ${
                          selectedSizeIndex === idx
                            ? 'border-[#1B3022] bg-[#1B3022]/5 ring-1 ring-[#1B3022]'
                            : 'border-[#D8D2C5] bg-white hover:border-[#8C7A5B]'
                        }`}
                      >
                        <div className="flex justify-between items-center font-medium text-sm text-[#1B3022]">
                          <span>{sz.label}</span>
                          <span>{sz.priceMod > 0 ? `+HK$${sz.priceMod}` : '標準價'}</span>
                        </div>
                        <p className="text-xs text-stone-500 mt-1">{sz.desc}</p>
                      </button>
                    ))}
                  </div>
                </div>

                {/* 免費心意卡留言輸入 */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-xs font-bold tracking-wider text-[#1B3022]">
                      免費附贈野獸派火漆印章心意卡留言（選填）：
                    </label>
                    <span className="text-[11px] text-stone-400">{giftCardMessage.length}/120 字</span>
                  </div>
                  <textarea
                    rows="3"
                    maxLength={120}
                    value={giftCardMessage}
                    onChange={(e) => setGiftCardMessage(e.target.value)}
                    placeholder="請輸入您想對收花人說的話，我們將以精美藝術字體印製並封上墨綠火漆印章..."
                    className="w-full bg-white border border-[#D8D2C5] p-3.5 text-sm focus:outline-none focus:border-[#1B3022]"
                  />
                </div>

                {/* 數量與加入購物車 */}
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <div className="flex items-center border border-[#D8D2C5] bg-white">
                    <button
                      onClick={() => setProductQty(Math.max(1, productQty - 1))}
                      className="p-3 text-stone-600 hover:text-[#1B3022]"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="px-4 text-sm font-semibold">{productQty}</span>
                    <button
                      onClick={() => setProductQty(productQty + 1)}
                      className="p-3 text-stone-600 hover:text-[#1B3022]"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  <button
                    onClick={() => handleAddToCart(selectedProduct, selectedSizeIndex, productQty, giftCardMessage)}
                    className="flex-1 py-3.5 px-6 bg-[#1B3022] text-[#C5A059] text-xs font-bold tracking-[0.2em] hover:bg-[#2A4734] transition flex items-center justify-center gap-2"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    加入購物袋 · HK$ {((selectedProduct.price + (selectedProduct.sizes[selectedSizeIndex]?.priceMod || 0)) * productQty).toLocaleString()}
                  </button>

                  <button
                    onClick={() => toggleWishlist(selectedProduct.id, selectedProduct.name)}
                    className="p-3.5 border border-[#D8D2C5] bg-white hover:border-[#9E1B32] transition"
                    aria-label="加入心願清單"
                  >
                    <Heart className={`w-5 h-5 ${wishlist.includes(selectedProduct.id) ? 'fill-[#9E1B32] text-[#9E1B32]' : 'text-stone-600'}`} />
                  </button>
                </div>

                {/* 花材成分表 */}
                <div className="pt-6 border-t border-[#E6E2DA]">
                  <h4 className="text-xs font-bold tracking-widest text-[#1B3022] uppercase mb-3">
                    主花材與工藝細節
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {selectedProduct.materials.map((mat, i) => (
                      <li key={i} className="text-xs text-stone-600 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059]" />
                        {mat}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* --------------------------------------------------------------------
            視圖 #8：品牌故事 (ABOUT US)
        -------------------------------------------------------------------- */}
        {currentView === 'about-us' && (
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-16">
            <div className="text-center space-y-4">
              <p className="text-xs tracking-[0.3em] text-[#C5A059] uppercase">OUR HERITAGE & PHILOSOPHY</p>
              <h1 className="text-3xl sm:text-5xl font-serif text-[#1B3022]">野獸派的藝術起源與香港美學</h1>
              <p className="text-sm text-stone-600 max-w-2xl mx-auto leading-relaxed">
                從一間以故事訂製花束的傳奇工作室，成長為橫跨花藝、居室香氛與藝術生活美學的現代奢華品牌。
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center bg-white p-8 sm:p-10 border border-[#E6E2DA]">
              <div className="aspect-square">
                <ProductArtIllustration type="rose-bouquet" />
              </div>
              <div className="space-y-4">
                <span className="text-xs text-[#C5A059] tracking-widest">2011 — 2026</span>
                <h2 className="text-2xl font-serif text-[#1B3022]">「花是情感的載體，而非單純的植物」</h2>
                <p className="text-sm text-stone-600 leading-relaxed">
                  野獸派（THE BEAST）名稱致敬二十世紀初法國「野獸派」（Fauvism）繪畫運動——大膽、率真、釋放色彩最原始的生命力。
                </p>
                <p className="text-sm text-stone-600 leading-relaxed">
                  在香港這座中西文化交匯、節奏明快的國際都會，我們希望為每一位走進中環置地廣場或尖沙咀 K11 MUSEA 門市的客人，保留一處可以慢下來閱讀花語、感受四季更迭的詩意角落。
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[
                { title: '全球直採頂級花材', desc: '與荷蘭、厄瓜多爾、肯亞及日本頂級花農建立長期直供合作，確保每枝花朵處於最佳綻放狀態。' },
                { title: '法式自然主義花藝', desc: '摒棄過度人工雕琢，尊重枝葉自然生長的線條與呼吸感，呈現如油畫般的層次美學。' },
                { title: '香港本土貼心服務', desc: '專屬恆溫冷鏈車隊覆蓋港島、九龍及新界，配合手寫書法賀牌與火漆印章心意卡。' }
              ].map((item, idx) => (
                <div key={idx} className="bg-[#1B3022] text-[#F9F8F6] p-7">
                  <Sparkles className="w-6 h-6 text-[#C5A059] mb-4" />
                  <h3 className="text-lg font-serif text-[#C5A059] mb-2">{item.title}</h3>
                  <p className="text-xs text-stone-300 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* --------------------------------------------------------------------
            視圖 #9：香港門市指南 (HK BOUTIQUES)
        -------------------------------------------------------------------- */}
        {currentView === 'hk-boutiques' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <p className="text-xs tracking-[0.25em] text-[#C5A059] uppercase mb-2">BOUTIQUE LOCATOR · HONG KONG</p>
              <h1 className="text-3xl sm:text-4xl font-serif text-[#1B3022] mb-4">香港門市與體驗空間指南</h1>
              <p className="text-sm text-stone-600">
                歡迎親臨我們位於港島及九龍核心地標的概念店，體驗即場鮮花訂製、香氛試聞及門市自取服務。
              </p>
            </div>

            <div className="space-y-8">
              {HK_BOUTIQUES.map(store => (
                <div key={store.id} className="bg-white border border-[#E6E2DA] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-7 space-y-4">
                    <span className="inline-block bg-[#1B3022] text-[#C5A059] text-xs px-3 py-1 tracking-widest">
                      {store.district}
                    </span>
                    <h2 className="text-2xl font-serif text-[#1B3022]">{store.name}</h2>
                    <p className="text-sm text-stone-600 leading-relaxed">{store.desc}</p>
                    <div className="space-y-2 text-sm text-stone-700 pt-2">
                      <p className="flex items-start gap-2.5">
                        <MapPin className="w-4 h-4 text-[#C5A059] shrink-0 mt-1" />
                        <span><strong>地址：</strong>{store.address}</span>
                      </p>
                      <p className="flex items-center gap-2.5">
                        <Clock className="w-4 h-4 text-[#C5A059] shrink-0" />
                        <span><strong>營業時間：</strong>{store.hours}</span>
                      </p>
                      <p className="flex items-center gap-2.5">
                        <Phone className="w-4 h-4 text-[#C5A059] shrink-0" />
                        <span><strong>門市專線：</strong>{store.phone}</span>
                      </p>
                      <p className="flex items-center gap-2.5">
                        <Info className="w-4 h-4 text-[#C5A059] shrink-0" />
                        <span><strong>交通指引：</strong>{store.transport}</span>
                      </p>
                    </div>
                  </div>

                  <div className="lg:col-span-5 bg-[#F9F8F6] p-6 border border-[#E6E2DA] space-y-4">
                    <h3 className="text-xs font-bold tracking-widest text-[#1B3022] uppercase">門市專屬服務</h3>
                    <ul className="space-y-2">
                      {store.features.map((feat, i) => (
                        <li key={i} className="text-xs text-stone-700 flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#1B3022]" />
                          {feat}
                        </li>
                      ))}
                    </ul>
                    <div className="pt-3 flex gap-3">
                      <button
                        onClick={() => triggerToast(`已為您預約「${store.name}」一對一選花服務`)}
                        className="flex-1 py-2.5 bg-[#1B3022] text-white text-xs tracking-widest hover:bg-[#2B4935]"
                      >
                        預約到店諮詢
                      </button>
                      <button
                        onClick={() => navigateTo('workshops')}
                        className="flex-1 py-2.5 border border-[#1B3022] text-[#1B3022] text-xs tracking-widest hover:bg-[#1B3022] hover:text-white transition"
                      >
                        查看門市工作坊
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* --------------------------------------------------------------------
            視圖 #10：花藝工作坊 (FLORAL WORKSHOPS)
        -------------------------------------------------------------------- */}
        {currentView === 'workshops' && <WorkshopsView />}

        {/* --------------------------------------------------------------------
            視圖 #11：鮮花養護指南 (FLOWER CARE GUIDE)
        -------------------------------------------------------------------- */}
        {currentView === 'care-guide' && (
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
            <div className="text-center max-w-2xl mx-auto">
              <p className="text-xs tracking-[0.25em] text-[#C5A059] uppercase mb-2">FLORAL CARE MANUAL</p>
              <h1 className="text-3xl sm:text-4xl font-serif text-[#1B3022] mb-4">鮮花與永生花專業養護指南</h1>
              <p className="text-sm text-stone-600">
                香港氣候春夏潮濕、冷氣室內較乾燥，掌握正確的養護步驟，可延長鮮花賞花期達 7 至 12 天。
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white border border-[#E6E2DA] p-8 space-y-5">
                <div className="flex items-center gap-3">
                  <Flower2 className="w-6 h-6 text-[#1B3022]" />
                  <h2 className="text-xl font-serif text-[#1B3022]">鮮花花束醒花與日常保養</h2>
                </div>
                <ol className="space-y-4 text-sm text-stone-700 list-decimal list-inside">
                  <li><strong>拆除包裝與醒花：</strong>收到花束後，請解開緞帶並移除花腳底部的保水棉。</li>
                  <li><strong>45度斜剪花莖：</strong>使用鋒利花剪將花莖底部斜剪約 2-3 厘米，增加吸水面積。</li>
                  <li><strong>深水養護與保鮮劑：</strong>花瓶注入 2/3 清水，倒入隨附的野獸派進口鮮花保鮮粉。</li>
                  <li><strong>避開冷氣出風口與陽光：</strong>香港室內冷氣強勁，請勿將花瓶置於冷氣出風口直吹或窗邊暴曬，亦應遠離成熟水果（會釋放乙烯加速凋謝）。</li>
                  <li><strong>每兩日換水修根：</strong>每隔 1-2 日更換清水並清洗花瓶內壁，重新修剪花腳 1 厘米。</li>
                </ol>
              </div>

              <div className="bg-[#1B3022] text-[#F9F8F6] p-8 space-y-5">
                <div className="flex items-center gap-3">
                  <Sparkles className="w-6 h-6 text-[#C5A059]" />
                  <h2 className="text-xl font-serif text-[#C5A059]">永生花禮盒防潮保養（香港特別版）</h2>
                </div>
                <ul className="space-y-4 text-sm text-stone-200">
                  <li><strong>切勿澆水或噴水：</strong>永生花已完成脫水保色處理，接觸水分會導致花瓣透明化或褪色。</li>
                  <li><strong>應對香港潮濕回南天：</strong>當香港春季相對濕度超過 80% 時，建議開啟室內抽濕機，或將永生花盒蓋上防塵罩並放入隨附的食品級乾燥劑。</li>
                  <li><strong>溫和除塵方式：</strong>若花瓣表面積聚微塵，可使用化妝用軟毛掃輕輕拂去，或以風筒調至「最低冷風檔」距離 30 厘米輕吹。</li>
                  <li><strong>避免陽光直射：</strong>長期強光照射會令天然植物色素緩慢變淡，請置於陰涼乾爽處欣賞。</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* --------------------------------------------------------------------
            視圖 #12：常見問題 (FAQ)
        -------------------------------------------------------------------- */}
        {currentView === 'faq' && (
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="text-center mb-12">
              <p className="text-xs tracking-[0.25em] text-[#C5A059] uppercase mb-2">CUSTOMER SERVICE & FAQ</p>
              <h1 className="text-3xl sm:text-4xl font-serif text-[#1B3022] mb-3">香港配送與常見問題解答</h1>
              <p className="text-sm text-stone-600">關於香港送貨範圍、即日急單截單時間及本地付款方式說明</p>
            </div>

            <div className="space-y-4">
              {[
                {
                  q: '1. 香港送貨服務覆蓋哪些地區？運費如何計算？',
                  a: '我們的專屬冷鏈車隊覆蓋香港島、九龍及新界大部分工商及住宅地區。單筆訂單折實滿 HK$800 即享免費送貨；未滿 HK$800 則收取 HK$80 運費。偏遠地區（包括東涌、馬灣、愉景灣、赤柱、西貢郊區）需額外收取 HK$150 偏遠地區配送附加費。暫不支援長洲、南丫島及坪洲等無陸路連接離島。'
                },
                {
                  q: '2. 可以安排「即日送貨」（Same-Day Delivery）嗎？截單時間是幾點？',
                  a: '可以！凡於每日下午 3:00 (15:00) 前完成付款的常規鮮花及永生花訂單，均可安排於當日傍晚 18:00 - 21:00 時段送達港島及九龍區。如欲預約上午 10:00 - 14:00 送達，請於前一日晚上 20:00 前下單。'
                },
                {
                  q: '3. 網站支援哪些香港本地付款方式？',
                  a: '我們支援香港顧客最常用的付款方式，包括：PayMe (滙豐)、FPS 轉數快、Visa / MasterCard / American Express 信用卡、Apple Pay 及 AlipayHK / WeChat Pay HK。企業客戶訂購開張花籃或月結鮮花亦可選擇銀行轉帳。'
                },
                {
                  q: '4. 可以指定準確的「分鐘」送達嗎（例如 13:15）？',
                  a: '由於香港路面交通情況多變，常規配送設有三個時段供選擇：「10:00 - 14:00」、「14:00 - 18:00」及「18:00 - 21:00」。若您有求婚或宴會等極嚴格時間要求，可於結帳時聯絡客服加購「VIP 專車點對點準時達服務」（附加費 HK$200）。'
                },
                {
                  q: '5. 送花時可以替我保密送花人身份嗎（匿名驚喜）？',
                  a: '絕對可以。我們的送貨員在聯絡收花人時，只會禮貌確認送貨地址及有禮品派遞，不會主動透露寄件人姓名。若您希望完全匿名，請勿在心意卡留言末尾署名即可。'
                }
              ].map((item, idx) => (
                <div key={idx} className="bg-white border border-[#E6E2DA] p-6">
                  <h3 className="text-base font-serif font-semibold text-[#1B3022] mb-2">{item.q}</h3>
                  <p className="text-sm text-stone-600 leading-relaxed">{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* --------------------------------------------------------------------
            視圖 #13：購物車 (SHOPPING CART)
        -------------------------------------------------------------------- */}
        {currentView === 'cart' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h1 className="text-3xl font-serif text-[#1B3022] mb-8">我的購物袋 ({cartTotalCount})</h1>

            {cart.length === 0 ? (
              <div className="bg-white border border-[#E6E2DA] p-16 text-center space-y-4">
                <ShoppingBag className="w-12 h-12 text-stone-300 mx-auto" />
                <h2 className="text-xl font-serif text-stone-700">您的購物袋目前是空的</h2>
                <p className="text-xs text-stone-500">探索野獸派當季鮮花與永生花禮盒，為摯愛送上驚喜</p>
                <button
                  onClick={() => navigateTo('fresh-bouquets')}
                  className="px-8 py-3 bg-[#1B3022] text-[#C5A059] text-xs font-bold tracking-widest"
                >
                  前往選購花藝作品
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                {/* 左側商品清單 */}
                <div className="lg:col-span-8 space-y-4">
                  {cart.map(item => (
                    <div key={item.cartItemId} className="bg-white border border-[#E6E2DA] p-5 flex flex-col sm:flex-row gap-5 items-start sm:items-center">
                      <div className="w-24 h-28 shrink-0 bg-[#F4F1EA]">
                        <ProductArtIllustration type={item.product.svgType} />
                      </div>
                      <div className="flex-1 space-y-1">
                        <h3 className="text-base font-serif text-[#1B3022]">{item.product.name}</h3>
                        <p className="text-xs text-stone-500">規格：{item.sizeLabel}</p>
                        <p className="text-xs text-[#8C7A5B] bg-[#F9F8F6] px-2.5 py-1.5 border-l-2 border-[#C5A059] mt-2">
                          心意卡留言：{item.cardNote}
                        </p>
                      </div>
                      <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto gap-4">
                        <span className="text-base font-bold text-[#1B3022]">
                          HK$ {(item.unitPrice * item.qty).toLocaleString()}
                        </span>
                        <div className="flex items-center gap-3">
                          <div className="flex items-center border border-stone-300">
                            <button
                              onClick={() =>
                                setCart(prev =>
                                  prev.map(c =>
                                    c.cartItemId === item.cartItemId ? { ...c, qty: Math.max(1, c.qty - 1) } : c
                                  )
                                )
                              }
                              className="p-1.5 text-stone-600"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="px-3 text-xs font-semibold">{item.qty}</span>
                            <button
                              onClick={() =>
                                setCart(prev =>
                                  prev.map(c =>
                                    c.cartItemId === item.cartItemId ? { ...c, qty: c.qty + 1 } : c
                                  )
                                )
                              }
                              className="p-1.5 text-stone-600"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <button
                            onClick={() =>
                              setCart(prev => prev.filter(c => c.cartItemId !== item.cartItemId))
                            }
                            className="text-stone-400 hover:text-red-700"
                            aria-label="移除商品"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* 右側金額摘要 */}
                <div className="lg:col-span-4">
                  <div className="bg-white border border-[#E6E2DA] p-6 space-y-5 sticky top-24">
                    <h2 className="text-lg font-serif text-[#1B3022] border-b border-stone-100 pb-3">
                      訂單金額摘要
                    </h2>

                    {/* 免運費進度提示 */}
                    <div className="bg-[#F0ECE3] p-3 text-xs text-[#1B3022]">
                      {cartSubtotal >= 800 ? (
                        <span className="flex items-center gap-1.5 font-medium">
                          <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                          已享香港市區免費專車送貨禮遇！
                        </span>
                      ) : (
                        <span>
                          再選購 <strong>HK$ {(800 - cartSubtotal).toLocaleString()}</strong> 即可享香港市區免運費
                        </span>
                      )}
                    </div>

                    <div className="space-y-2.5 text-sm">
                      <div className="flex justify-between text-stone-600">
                        <span>商品小計</span>
                        <span>HK$ {cartSubtotal.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-stone-600">
                        <span>預計香港配送運費</span>
                        <span>{shippingFee === 0 ? '免費 (HK$0)' : `HK$ ${shippingFee}`}</span>
                      </div>
                      <div className="flex justify-between text-base font-bold text-[#1B3022] pt-3 border-t border-stone-200">
                        <span>合共總額</span>
                        <span>HK$ {(cartSubtotal + shippingFee).toLocaleString()}</span>
                      </div>
                    </div>

                    <button
                      onClick={() => navigateTo('checkout')}
                      className="w-full py-3.5 bg-[#1B3022] text-[#C5A059] text-xs font-bold tracking-[0.2em] hover:bg-[#2A4734] transition"
                    >
                      前往香港送貨結帳
                    </button>
                    <button
                      onClick={() => navigateTo('fresh-bouquets')}
                      className="w-full py-2.5 text-xs text-stone-500 hover:text-[#1B3022] text-center"
                    >
                      繼續選購其他花禮
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* --------------------------------------------------------------------
            視圖 #14：香港本地結帳頁面 (CHECKOUT)
        -------------------------------------------------------------------- */}
        {currentView === 'checkout' && (
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h1 className="text-3xl font-serif text-[#1B3022] mb-8">香港配送資料與付款結帳</h1>

            <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              <div className="lg:col-span-7 space-y-8">
                {/* 步驟 1：香港送貨地區與地址 */}
                <div className="bg-white border border-[#E6E2DA] p-6 space-y-5">
                  <h2 className="text-lg font-serif text-[#1B3022] border-b border-stone-100 pb-3">
                    1. 香港收花人及送貨地址
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs text-stone-600 mb-1">收花人姓名 / 稱謂 *</label>
                      <input
                        type="text"
                        required
                        placeholder="例如：陳小姐 / Miss Chan"
                        value={checkoutForm.recipientName}
                        onChange={(e) => setCheckoutForm({ ...checkoutForm, recipientName: e.target.value })}
                        className="w-full border border-stone-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#1B3022]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-stone-600 mb-1">收花人香港手提電話 *</label>
                      <input
                        type="tel"
                        required
                        placeholder="+852 9XXX XXXX"
                        value={checkoutForm.recipientPhone}
                        onChange={(e) => setCheckoutForm({ ...checkoutForm, recipientPhone: e.target.value })}
                        className="w-full border border-stone-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#1B3022]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-stone-600 mb-1">配送大區 *</label>
                      <select
                        value={checkoutForm.region}
                        onChange={(e) => setCheckoutForm({ ...checkoutForm, region: e.target.value })}
                        className="w-full border border-stone-300 px-3.5 py-2.5 text-sm bg-white"
                      >
                        <option value="香港島">香港島 (滿 $800 免運費)</option>
                        <option value="九龍">九龍 (滿 $800 免運費)</option>
                        <option value="新界">新界 (滿 $800 免運費)</option>
                        <option value="離島及偏遠地區 (東涌/愉景灣/赤柱)">離島及偏遠地區 (+HK$150 附加費)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs text-stone-600 mb-1">分區選擇 *</label>
                      <select
                        value={checkoutForm.district}
                        onChange={(e) => setCheckoutForm({ ...checkoutForm, district: e.target.value })}
                        className="w-full border border-stone-300 px-3.5 py-2.5 text-sm bg-white"
                      >
                        <option>中西區 (中環 / 半山 / 上環)</option>
                        <option>灣仔區 (灣仔 / 銅鑼灣 / 跑馬地)</option>
                        <option>東區 / 南區 (太古 / 淺水灣)</option>
                        <option>油尖旺區 (尖沙咀 / 九龍站 / 旺角)</option>
                        <option>九龍城 / 觀塘區 (啟德 / 九龍塘)</option>
                        <option>沙田 / 西貢區 (將軍澳 / 馬鞍山)</option>
                        <option>荃灣 / 屯門 / 元朗區</option>
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs text-stone-600 mb-1">詳細大廈、樓層及室號 *</label>
                      <input
                        type="text"
                        required
                        placeholder="例如：中環金融街 8 號國際金融中心二期 38 樓接待處"
                        value={checkoutForm.address}
                        onChange={(e) => setCheckoutForm({ ...checkoutForm, address: e.target.value })}
                        className="w-full border border-stone-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#1B3022]"
                      />
                    </div>
                  </div>
                </div>

                {/* 步驟 2：送貨日期與時段 */}
                <div className="bg-white border border-[#E6E2DA] p-6 space-y-4">
                  <h2 className="text-lg font-serif text-[#1B3022] border-b border-stone-100 pb-3">
                    2. 預約冷鏈專車送貨時段
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs text-stone-600 mb-1">送貨日期 *</label>
                      <input
                        type="date"
                        value={checkoutForm.deliveryDate}
                        onChange={(e) => setCheckoutForm({ ...checkoutForm, deliveryDate: e.target.value })}
                        className="w-full border border-stone-300 px-3.5 py-2.5 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-stone-600 mb-1">送貨時段 *</label>
                      <select
                        value={checkoutForm.deliverySlot}
                        onChange={(e) => setCheckoutForm({ ...checkoutForm, deliverySlot: e.target.value })}
                        className="w-full border border-stone-300 px-3.5 py-2.5 text-sm bg-white"
                      >
                        <option>10:00 - 14:00 (上午時段)</option>
                        <option>14:00 - 18:00 (下午時段)</option>
                        <option>18:00 - 21:00 (晚間浪漫時段)</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* 步驟 3：香港本地付款方式 */}
                <div className="bg-white border border-[#E6E2DA] p-6 space-y-4">
                  <h2 className="text-lg font-serif text-[#1B3022] border-b border-stone-100 pb-3">
                    3. 選擇付款方式
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {[
                      { id: 'PayMe', label: 'PayMe (滙豐)', desc: '掃描 PayCode 即時確認' },
                      { id: 'FPS 轉數快', label: 'FPS 轉數快', desc: '全港銀行跨行零手續費' },
                      { id: '信用卡 (Visa/Master)', label: '信用卡 / Apple Pay', desc: '支援 Visa / Master / AE' }
                    ].map(pm => (
                      <button
                        type="button"
                        key={pm.id}
                        onClick={() => setCheckoutForm({ ...checkoutForm, paymentMethod: pm.id })}
                        className={`p-4 text-left border transition ${
                          checkoutForm.paymentMethod === pm.id
                            ? 'border-[#1B3022] bg-[#1B3022]/5 ring-1 ring-[#1B3022]'
                            : 'border-stone-200 hover:border-stone-400'
                        }`}
                      >
                        <p className="text-sm font-bold text-[#1B3022]">{pm.label}</p>
                        <p className="text-[11px] text-stone-500 mt-1">{pm.desc}</p>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* 右側訂單核對與提交 */}
              <div className="lg:col-span-5">
                <div className="bg-white border border-[#E6E2DA] p-6 space-y-5 sticky top-24">
                  <h2 className="text-lg font-serif text-[#1B3022] border-b border-stone-100 pb-3">
                    核對訂購花禮 ({cartTotalCount} 件)
                  </h2>
                  <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
                    {cart.map(c => (
                      <div key={c.cartItemId} className="flex justify-between text-xs border-b border-stone-100 pb-2.5">
                        <div>
                          <p className="font-medium text-[#1B3022]">{c.product.name} × {c.qty}</p>
                          <p className="text-stone-400">{c.sizeLabel}</p>
                        </div>
                        <span className="font-semibold">HK$ {(c.unitPrice * c.qty).toLocaleString()}</span>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-2 text-sm pt-2">
                    <div className="flex justify-between text-stone-600">
                      <span>商品小計</span>
                      <span>HK$ {cartSubtotal.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-stone-600">
                      <span>香港配送運費 ({checkoutForm.region})</span>
                      <span>{shippingFee === 0 ? '免費' : `HK$ ${shippingFee}`}</span>
                    </div>
                    <div className="flex justify-between text-lg font-bold text-[#1B3022] pt-3 border-t border-stone-200">
                      <span>實付總金額</span>
                      <span>HK$ {(cartSubtotal + shippingFee).toLocaleString()}</span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 bg-[#1B3022] text-[#C5A059] text-xs font-bold tracking-[0.2em] hover:bg-[#2B4935] transition"
                  >
                    確認訂單並使用 {checkoutForm.paymentMethod} 付款
                  </button>
                </div>
              </div>
            </form>
          </div>
        )}

        {/* --------------------------------------------------------------------
            附加確認畫面：訂單完成確認頁 (ORDER CONFIRMATION)
        -------------------------------------------------------------------- */}
        {currentView === 'order-success' && lastCompletedOrder && (
          <div className="max-w-2xl mx-auto px-4 py-16 text-center">
            <div className="bg-white border border-[#C5A059] p-8 sm:p-12 shadow-lg space-y-6">
              <CheckCircle2 className="w-16 h-16 text-[#1B3022] mx-auto" />
              <p className="text-xs tracking-[0.25em] text-[#C5A059] uppercase">ORDER CONFIRMED</p>
              <h1 className="text-3xl font-serif text-[#1B3022]">感謝您的訂購，花藝師已接單</h1>
              <p className="text-sm text-stone-600">
                訂單編號：<strong className="text-[#1B3022]">{lastCompletedOrder.id}</strong>
              </p>

              <div className="bg-[#F9F8F6] p-5 text-left text-xs space-y-2 border border-[#E6E2DA]">
                <p><strong>收花人：</strong>{lastCompletedOrder.recipient}</p>
                <p><strong>配送地區：</strong>{lastCompletedOrder.district}</p>
                <p><strong>預約時段：</strong>{lastCompletedOrder.deliverySlot}</p>
                <p><strong>付款方式：</strong>{lastCompletedOrder.paymentMethod} (已確認收款 HK$ {lastCompletedOrder.total.toLocaleString()})</p>
              </div>

              <div className="pt-4 flex flex-wrap justify-center gap-4">
                <button
                  onClick={() => navigateTo('member-center')}
                  className="px-7 py-3 bg-[#1B3022] text-[#C5A059] text-xs font-bold tracking-widest"
                >
                  追蹤即時配送狀態
                </button>
                <button
                  onClick={() => navigateTo('home')}
                  className="px-7 py-3 border border-[#1B3022] text-[#1B3022] text-xs tracking-widest"
                >
                  返回首頁
                </button>
              </div>
            </div>
          </div>
        )}

        {/* --------------------------------------------------------------------
            視圖 #15：會員中心與訂單追蹤 (MEMBER & ORDER TRACKING)
        -------------------------------------------------------------------- */}
        {currentView === 'member-center' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            {/* 會員黑卡尊榮橫幅 */}
            <div className="bg-[#1B3022] text-[#F9F8F6] p-8 rounded-sm mb-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 border border-[#C5A059]/40">
              <div>
                <span className="text-xs tracking-[0.25em] text-[#C5A059] uppercase">{memberInfo.tier}</span>
                <h1 className="text-2xl sm:text-3xl font-serif mt-1">{memberInfo.name}</h1>
                <p className="text-xs text-stone-300 mt-1">{memberInfo.phone} · {memberInfo.email}</p>
              </div>
              <div className="bg-white/10 px-6 py-4 border border-[#C5A059]/30 text-center">
                <span className="text-xs text-stone-300 block">野獸派花藝積分</span>
                <span className="text-2xl font-serif text-[#C5A059] font-bold">{memberInfo.points} PTS</span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              {/* 左側：歷史訂單與香港專車配送進度追蹤 */}
              <div className="lg:col-span-7 space-y-6">
                <h2 className="text-xl font-serif text-[#1B3022] flex items-center gap-2">
                  <Truck className="w-5 h-5 text-[#C5A059]" />
                  歷史訂單與即時配送狀態追蹤
                </h2>

                {orders.map(ord => (
                  <div key={ord.id} className="bg-white border border-[#E6E2DA] p-6 space-y-4">
                    <div className="flex flex-wrap justify-between items-center gap-2 border-b border-stone-100 pb-3">
                      <div>
                        <span className="text-xs font-bold text-[#1B3022]">{ord.id}</span>
                        <span className="text-xs text-stone-400 ml-3">下單日期：{ord.date}</span>
                      </div>
                      <span className="text-xs bg-[#1B3022] text-[#C5A059] px-3 py-1 font-medium">
                        {ord.status}
                      </span>
                    </div>

                    {/* 視覺化配送進度條 */}
                    <div className="grid grid-cols-4 gap-2 text-center text-[11px] py-2">
                      {['已接單確認', '花藝師製作中', '冷鏈專車派送中', '已簽收送達'].map((stepLabel, sIdx) => (
                        <div key={sIdx} className="space-y-1.5">
                          <div className={`h-1.5 rounded-full ${sIdx < ord.step ? 'bg-[#1B3022]' : 'bg-stone-200'}`} />
                          <span className={sIdx < ord.step ? 'text-[#1B3022] font-semibold' : 'text-stone-400'}>
                            {stepLabel}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="text-xs text-stone-600 space-y-1 bg-[#F9F8F6] p-3.5">
                      <p><strong>收花人及地區：</strong>{ord.recipient} — {ord.district}</p>
                      <p><strong>配送時段與付款：</strong>{ord.deliverySlot} · {ord.paymentMethod}</p>
                    </div>

                    <div className="flex justify-between items-center pt-2">
                      <div className="text-xs text-stone-700">
                        {ord.items.map((it, i) => (
                          <span key={i}>{it.name} ({it.size}) × {it.qty}</span>
                        ))}
                      </div>
                      <span className="text-sm font-bold text-[#1B3022]">HK$ {ord.total.toLocaleString()}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* 右側：我的心願收藏清單 */}
              <div className="lg:col-span-5 space-y-6">
                <h2 className="text-xl font-serif text-[#1B3022] flex items-center gap-2">
                  <Heart className="w-5 h-5 text-[#9E1B32]" />
                  我的心願收藏清單 ({wishlist.length})
                </h2>

                {wishlist.length === 0 ? (
                  <div className="bg-white border border-[#E6E2DA] p-8 text-center text-xs text-stone-500">
                    暫時未收藏任何花藝作品
                  </div>
                ) : (
                  <div className="space-y-4">
                    {INITIAL_PRODUCTS.filter(p => wishlist.includes(p.id)).map(prod => (
                      <div key={prod.id} className="bg-white border border-[#E6E2DA] p-4 flex gap-4 items-center">
                        <div
                          onClick={() => openProductDetail(prod)}
                          className="w-16 h-20 shrink-0 cursor-pointer"
                        >
                          <ProductArtIllustration type={prod.svgType} />
                        </div>
                        <div className="flex-1">
                          <h4
                            onClick={() => openProductDetail(prod)}
                            className="text-sm font-serif text-[#1B3022] cursor-pointer hover:underline"
                          >
                            {prod.name}
                          </h4>
                          <p className="text-xs font-semibold text-[#8C7A5B] mt-1">
                            HK$ {prod.price.toLocaleString()}
                          </p>
                          <div className="mt-2 flex gap-3">
                            <button
                              onClick={() => handleAddToCart(prod, 0, 1)}
                              className="text-[11px] bg-[#1B3022] text-white px-3 py-1"
                            >
                              加入購物袋
                            </button>
                            <button
                              onClick={() => toggleWishlist(prod.id, prod.name)}
                              className="text-[11px] text-stone-400 hover:text-red-700"
                            >
                              移除
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* ======================================================================
          全局頁尾 (FOOTER - 包含所有 15 個頁面快速入口與香港客服資訊)
      ====================================================================== */}
      <footer className="bg-[#14241B] text-[#F9F8F6] border-t border-[#C5A059]/30 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-4">
            <h3 className="text-xl font-serif tracking-[0.2em] text-[#C5A059]">THE BEAST</h3>
            <p className="text-xs text-stone-300 leading-relaxed">
              野獸派花店香港官方旗艦平台。以花藝傳遞情感故事，為香港都市生活注入恆久藝術美學。
            </p>
            <div className="text-xs text-stone-400 space-y-1 pt-2">
              <p>香港顧客服務熱線：+852 2810 8899</p>
              <p>企業及婚禮查詢：hk-bespoke@thebeastshop.com</p>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold tracking-[0.2em] text-[#C5A059] uppercase mb-4">花藝與香氛系列</h4>
            <ul className="space-y-2.5 text-xs text-stone-300">
              <li><button onClick={() => navigateTo('fresh-bouquets')} className="hover:text-[#C5A059]">鮮花花束系列</button></li>
              <li><button onClick={() => navigateTo('preserved-flowers')} className="hover:text-[#C5A059]">永生花禮盒與玻璃罩</button></li>
              <li><button onClick={() => navigateTo('fragrance-vases')} className="hover:text-[#C5A059]">藝術花器與居室香氛</button></li>
              <li><button onClick={() => navigateTo('occasions')} className="hover:text-[#C5A059]">節日限定與新店開張花籃</button></li>
              <li><button onClick={() => navigateTo('bespoke-events')} className="hover:text-[#C5A059]">婚禮佈置與企業訂閱</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold tracking-[0.2em] text-[#C5A059] uppercase mb-4">探索與顧客服務</h4>
            <ul className="space-y-2.5 text-xs text-stone-300">
              <li><button onClick={() => navigateTo('about-us')} className="hover:text-[#C5A059]">品牌故事與美學理念</button></li>
              <li><button onClick={() => navigateTo('hk-boutiques')} className="hover:text-[#C5A059]">香港門市指南 (中環 / 尖沙咀 / 銅鑼灣)</button></li>
              <li><button onClick={() => navigateTo('workshops')} className="hover:text-[#C5A059]">香港週末花藝工作坊</button></li>
              <li><button onClick={() => navigateTo('care-guide')} className="hover:text-[#C5A059]">鮮花與永生花養護指南</button></li>
              <li><button onClick={() => navigateTo('faq')} className="hover:text-[#C5A059]">香港送貨範圍及常見問題</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold tracking-[0.2em] text-[#C5A059] uppercase mb-4">會員中心與本地支付</h4>
            <ul className="space-y-2.5 text-xs text-stone-300 mb-5">
              <li><button onClick={() => navigateTo('member-center')} className="hover:text-[#C5A059]">訂單即時配送追蹤</button></li>
              <li><button onClick={() => navigateTo('member-center')} className="hover:text-[#C5A059]">我的心願收藏清單</button></li>
              <li><button onClick={() => navigateTo('cart')} className="hover:text-[#C5A059]">購物袋與運費計算</button></li>
            </ul>
            <div className="flex flex-wrap gap-2 text-[11px]">
              <span className="px-2.5 py-1 bg-white/10 border border-white/20">PayMe</span>
              <span className="px-2.5 py-1 bg-white/10 border border-white/20">FPS 轉數快</span>
              <span className="px-2.5 py-1 bg-white/10 border border-white/20">VISA / Master</span>
              <span className="px-2.5 py-1 bg-white/10 border border-white/20">Apple Pay</span>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 py-5 text-center text-[11px] text-stone-400">
          © 2026 THE BEAST HONG KONG 野獸派花店香港有限公司. 版權所有。所有價格均以港幣 (HK$) 計算。
        </div>
      </footer>

      {/* 柔和懸浮提示訊息 (Toast Notification) */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#1B3022] text-[#F9F8F6] border border-[#C5A059] px-5 py-3.5 shadow-2xl flex items-center gap-3 max-w-sm animate-fade-in">
          <Sparkles className="w-4 h-4 text-[#C5A059] shrink-0" />
          <span className="text-xs leading-relaxed">{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
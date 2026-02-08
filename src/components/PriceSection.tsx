import { motion } from 'framer-motion';
import { CreditCard, DollarSign, Info, Phone, Shield, Star } from 'lucide-react';

const PriceSection = () => {
  const priceFactors = [
    {
      icon: DollarSign,
      title: '방문 인원',
      description: '2~4명 소규모부터 10명 이상 대규모까지 인원에 따라 요금이 달라집니다.',
      detail: '1인당 기준 적용'
    },
    {
      icon: Star,
      title: '주대 선택',
      description: '기본주부터 프리미엄 양주까지 선택하신 주종에 따라 가격이 책정됩니다.',
      detail: '양주/위스키/샴페인'
    },
    {
      icon: Info,
      title: '이용 시간',
      description: '평균 2~3시간 이용 기준이며, 추가 시간은 별도 요금이 적용됩니다.',
      detail: '기본 2시간 포함'
    }
  ];

  const included = [
    '기본 안주 세팅',
    '1회 초이스 기회',
    '룸 사용료',
    '기본 서비스',
    '세금 포함'
  ];

  const additional = [
    { item: '추가 초이스', note: '별도 비용' },
    { item: '시간 연장', note: '30분 단위' },
    { item: '프리미엄 주류', note: '선택 시' },
    { item: '특별 서비스', note: '요청 시' }
  ];

  return (
    <section id="price" className="py-20 bg-gradient-to-b from-black via-purple-950/10 to-black">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-900/30 border border-purple-500/30 mb-4">
            <CreditCard className="w-4 h-4 text-purple-400" />
            <span className="text-sm text-gray-300">Price Guide</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-6">
            <span className="bg-gradient-to-r from-purple-400 to-slate-300 text-gradient glow-purple">
              투명한 가격 구조
            </span>
            <br />
            <span className="text-white glow-silver">숨김없는 요금 안내</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto leading-relaxed">
            <strong className="text-white">강남 달토</strong>는 예약 시 정확한 견적을 제공하며,
            <a href="#system" className="text-purple-400 hover:text-purple-300 underline ml-1">10년 운영 경험</a>을 바탕으로
            합리적인 가격 체계를 유지합니다.
          </p>
        </motion.div>

        {/* Price Factors */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {priceFactors.map((factor, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group p-6 rounded-2xl bg-gradient-to-br from-purple-900/20 to-slate-900/20 backdrop-blur-md border border-purple-500/20 hover:border-purple-500/50 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-600/40 to-purple-800/40 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <factor.icon className="w-7 h-7 text-purple-300" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{factor.title}</h3>
              <p className="text-gray-400 text-sm mb-3 leading-relaxed">{factor.description}</p>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-900/30 border border-purple-500/30">
                <span className="text-xs text-purple-300">{factor.detail}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* What's Included */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-8 rounded-2xl bg-gradient-to-br from-purple-900/30 to-slate-900/30 backdrop-blur-md border border-purple-500/30"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-600/40 to-green-800/40 flex items-center justify-center">
                <Shield className="w-6 h-6 text-green-300" />
              </div>
              <h3 className="text-2xl font-bold text-white">기본 포함 사항</h3>
            </div>
            <ul className="space-y-3">
              {included.map((item, idx) => (
                <motion.li
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  className="flex items-center gap-3 text-gray-300"
                >
                  <div className="w-6 h-6 rounded-full bg-green-600/20 border border-green-500/30 flex items-center justify-center flex-shrink-0">
                    <span className="text-green-400 text-xs">✓</span>
                  </div>
                  <span>{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-8 rounded-2xl bg-gradient-to-br from-slate-900/50 to-purple-900/20 backdrop-blur-md border border-purple-500/20"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600/40 to-purple-800/40 flex items-center justify-center">
                <Info className="w-6 h-6 text-purple-300" />
              </div>
              <h3 className="text-2xl font-bold text-white">추가 옵션</h3>
            </div>
            <ul className="space-y-3">
              {additional.map((item, idx) => (
                <motion.li
                  key={idx}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  className="flex items-center justify-between p-3 rounded-lg bg-purple-900/10 border border-purple-500/10"
                >
                  <span className="text-gray-300">{item.item}</span>
                  <span className="text-sm text-purple-400 font-semibold">{item.note}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Price Range Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-purple-900/40 to-slate-900/40 backdrop-blur-md rounded-2xl p-8 border border-purple-500/30"
        >
          <div className="text-center mb-6">
            <h3 className="text-2xl font-bold text-white mb-3">
              <span className="bg-gradient-to-r from-purple-400 to-slate-300 text-gradient">
                일반적인 이용 요금
              </span>
            </h3>
            <p className="text-gray-400">
              평균 2~4명 방문 기준, 기본 주대 포함 시
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {[
              { label: '평일 기본', range: '1인 10~15만원', popular: false },
              { label: '주말 기본', range: '1인 12~17만원', popular: true },
              { label: '프리미엄', range: '1인 20만원~', popular: false }
            ].map((tier, idx) => (
              <div
                key={idx}
                className={`p-6 rounded-xl text-center ${
                  tier.popular
                    ? 'bg-gradient-to-br from-purple-600/40 to-purple-800/40 border-2 border-purple-400 shadow-lg shadow-purple-500/30'
                    : 'bg-slate-800/30 border border-slate-600/30'
                }`}
              >
                {tier.popular && (
                  <div className="inline-block px-3 py-1 rounded-full bg-purple-500 text-white text-xs font-bold mb-3">
                    인기
                  </div>
                )}
                <div className={`text-lg font-bold mb-2 ${
                  tier.popular ? 'text-purple-300' : 'text-white'
                }`}>
                  {tier.label}
                </div>
                <div className="text-2xl font-black text-white">{tier.range}</div>
              </div>
            ))}
          </div>

          <div className="space-y-4 text-center">
            <p className="text-gray-400 text-sm">
              ※ 정확한 비용은 인원, 주대, 요일에 따라 달라지며, <a href="#reservation" className="text-purple-400 hover:text-purple-300 underline">예약 시 상세 견적</a>을 제공해드립니다.
            </p>
            <p className="text-gray-300">
              <strong className="text-white">숨김 비용 없음</strong> · 예약금 불필요 · 투명한 요금 체계
            </p>
            <a
              href="tel:01023033778"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-600 to-purple-700 rounded-full text-white font-bold text-lg shadow-lg shadow-purple-500/50 hover:shadow-purple-500/80 hover:scale-105 transition-all"
            >
              <Phone className="w-5 h-5" />
              <span>정확한 견적 문의하기</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PriceSection;

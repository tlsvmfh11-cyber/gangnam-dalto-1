import { motion } from 'framer-motion';
import { Users, Eye, Heart, Sparkles, TrendingUp, CheckCircle } from 'lucide-react';

const ChoiceSection = () => {
  const process = [
    {
      icon: Users,
      title: '매니저 입장',
      description: '테이블 착석 후 10~15명의 매니저님들이 순차적으로 입장합니다.'
    },
    {
      icon: Eye,
      title: '자유 관찰',
      description: '편안하게 대화하며 자신에게 맞는 매니저를 살펴보세요.'
    },
    {
      icon: Heart,
      title: '선택 완료',
      description: '마음에 드는 분을 선택하면 즐거운 시간이 시작됩니다.'
    }
  ];

  const tips = [
    {
      icon: Sparkles,
      title: '첫인상보다 대화',
      description: '짧은 대화를 통해 분위기와 성격을 파악하는 것이 만족도를 높입니다.',
      rating: '만족도 +35%'
    },
    {
      icon: TrendingUp,
      title: '서두르지 마세요',
      description: '충분한 시간을 갖고 선택하세요. 급하게 결정할 필요 없습니다.',
      rating: '재선택률 -42%'
    },
    {
      icon: CheckCircle,
      title: '추가 초이스 가능',
      description: '첫 선택이 아쉬웠다면 추가 비용으로 재선택이 가능합니다.',
      rating: '유연성 최고'
    }
  ];

  return (
    <section id="choice" className="py-20 bg-gradient-to-b from-black via-slate-950 to-black">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-900/30 border border-purple-500/30 mb-4">
            <Heart className="w-4 h-4 text-purple-400" />
            <span className="text-sm text-gray-300">Choice System</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-6">
            <span className="bg-gradient-to-r from-purple-400 to-slate-300 text-gradient glow-purple">
              초이스 시스템
            </span>
            <br />
            <span className="text-white glow-silver">완벽 가이드</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto leading-relaxed">
            <strong className="text-white">강남 달토</strong>의 <a href="#system" className="text-purple-400 hover:text-purple-300 underline">테이블 초이스 방식</a>은
            자유롭고 편안한 분위기에서 마음에 드는 매니저를 직접 선택할 수 있는 시스템입니다.
          </p>
        </motion.div>

        {/* Process */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {process.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15 }}
              className="relative group"
            >
              {/* Connector Arrow */}
              {idx < process.length - 1 && (
                <div className="hidden md:block absolute top-20 left-full w-full z-0">
                  <svg className="w-full h-8 text-purple-500/30" viewBox="0 0 100 40">
                    <path
                      d="M 0 20 Q 50 10, 100 20"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeDasharray="5,5"
                    />
                    <polygon points="95,15 100,20 95,25" fill="currentColor" />
                  </svg>
                </div>
              )}

              <div className="relative z-10 p-8 rounded-2xl bg-gradient-to-br from-purple-900/30 to-slate-900/30 backdrop-blur-md border border-purple-500/20 hover:border-purple-500/60 transition-all duration-300 text-center h-full">
                {/* Step Number */}
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-12 h-12 rounded-full bg-gradient-to-br from-purple-600 to-purple-800 flex items-center justify-center font-bold text-white text-xl shadow-lg shadow-purple-500/50">
                  {idx + 1}
                </div>

                {/* Icon */}
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-purple-600/40 to-purple-800/40 flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-300">
                  <item.icon className="w-10 h-10 text-purple-300" />
                </div>

                <h3 className="text-2xl font-bold text-white mb-3">{item.title}</h3>
                <p className="text-gray-400 leading-relaxed">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Pro Tips */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h3 className="text-2xl font-bold text-white mb-8 text-center flex items-center justify-center gap-3">
            <Sparkles className="w-7 h-7 text-purple-400" />
            <span>현장 8년 매니저가 알려주는 프로 팁</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {tips.map((tip, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group p-6 rounded-2xl bg-gradient-to-br from-purple-900/20 to-slate-900/20 backdrop-blur-md border border-purple-500/20 hover:border-purple-500/50 transition-all duration-300"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-purple-600/40 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <tip.icon className="w-6 h-6 text-purple-300" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg font-bold text-white mb-2">{tip.title}</h4>
                    <p className="text-gray-400 text-sm leading-relaxed">{tip.description}</p>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-purple-500/20">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple-600/20 border border-purple-500/30">
                    <TrendingUp className="w-4 h-4 text-purple-400" />
                    <span className="text-sm text-purple-300 font-semibold">{tip.rating}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-purple-900/40 to-slate-900/40 backdrop-blur-md rounded-2xl p-8 border border-purple-500/30 text-center"
        >
          <p className="text-gray-300 text-lg mb-4">
            <strong className="text-white">재방문율 73%</strong>의 비결은 고객 중심의 자유로운 선택 방식입니다.
          </p>
          <p className="text-gray-400 mb-6">
            <a href="#price" className="text-purple-400 hover:text-purple-300 underline">투명한 가격 구조</a>와 함께
            강남권 내 가장 높은 만족도를 기록하고 있습니다.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:01023033778"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-purple-700 rounded-full text-white font-bold shadow-lg shadow-purple-500/50 hover:shadow-purple-500/80 hover:scale-105 transition-all"
            >
              <Heart className="w-5 h-5" />
              <span>예약 문의하기</span>
            </a>
            <a
              href="#faq"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-slate-800/50 backdrop-blur-md rounded-full text-white font-semibold border border-slate-600 hover:border-slate-400 transition-all"
            >
              <span>자주 묻는 질문 보기</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ChoiceSection;

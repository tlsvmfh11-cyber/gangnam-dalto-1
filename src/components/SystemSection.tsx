import { motion } from 'framer-motion';
import { Sparkles, Users, Clock, Shield } from 'lucide-react';

const SystemSection = () => {
  const features = [
    {
      icon: Sparkles,
      title: '테이블 초이스 방식',
      description: '착석 후 매니저님들이 순차 입장하여 마음에 드는 분을 직접 선택하는 자유로운 시스템입니다.'
    },
    {
      icon: Users,
      title: '높은 자유도',
      description: '일반 룸살롱보다 편안한 분위기에서 자연스러운 대화와 즐거운 시간을 보내실 수 있습니다.'
    },
    {
      icon: Clock,
      title: '합리적인 가격',
      description: '프리미엄 서비스를 합리적인 비용으로 이용 가능하며, 추가 비용 없이 투명한 요금 체계를 제공합니다.'
    },
    {
      icon: Shield,
      title: '철저한 매니지먼트',
      description: '10년 운영 경험을 바탕으로 안전하고 쾌적한 환경을 유지하며, 고객 만족도 4.7/5.0을 기록하고 있습니다.'
    }
  ];

  return (
    <section id="system" className="py-20 bg-gradient-to-b from-black via-slate-950 to-black">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-900/30 border border-purple-500/30 mb-4">
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span className="text-sm text-gray-300">System Guide</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-6">
            <span className="bg-gradient-to-r from-purple-400 to-slate-300 text-gradient glow-purple">
              강남 달토 하이퍼블릭
            </span>
            <br />
            <span className="text-white glow-silver">시스템 완벽 이해</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto leading-relaxed">
            <strong className="text-white">강남 달토</strong>는 전통적인 룸살롱과 가라오케의 장점을 결합한{' '}
            <a href="#choice" className="text-purple-400 hover:text-purple-300 underline">하이퍼블릭 시스템</a>을 운영합니다.
            연간 5,000팀 이상이 방문하며, <strong className="text-purple-300">재방문율 73%</strong>를 자랑합니다.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group relative p-8 rounded-2xl bg-gradient-to-br from-purple-900/20 to-slate-900/20 backdrop-blur-md border border-purple-500/20 hover:border-purple-500/50 transition-all duration-300"
            >
              {/* Icon */}
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-purple-600 to-purple-800 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-purple-500/50">
                <feature.icon className="w-8 h-8 text-white" />
              </div>

              {/* Content */}
              <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-purple-300 transition-colors">
                {feature.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">
                {feature.description}
              </p>

              {/* Hover Effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-purple-600/0 to-purple-600/0 group-hover:from-purple-600/5 group-hover:to-transparent transition-all duration-300" />
            </motion.div>
          ))}
        </div>

        {/* Comparison */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-purple-900/30 to-slate-900/30 backdrop-blur-md rounded-2xl p-8 border border-purple-500/30"
        >
          <h3 className="text-2xl font-bold text-white mb-6 text-center">
            <span className="bg-gradient-to-r from-purple-400 to-slate-300 text-gradient">
              다른 업종과 어떻게 다른가요?
            </span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: '룸살롱',
                desc: '고정 테이블 + 1:1 서비스',
                badge: '전통형'
              },
              {
                name: '하이퍼블릭',
                desc: '자유 선택 + 그룹 서비스',
                badge: '강남 달토'
              },
              {
                name: '가라오케',
                desc: '노래방 + 간단 서비스',
                badge: '엔터형'
              }
            ].map((item, idx) => (
              <div
                key={idx}
                className={`p-6 rounded-xl text-center ${
                  idx === 1
                    ? 'bg-gradient-to-br from-purple-600/40 to-purple-800/40 border-2 border-purple-400 shadow-lg shadow-purple-500/30'
                    : 'bg-slate-800/30 border border-slate-600/30'
                }`}
              >
                <div className={`inline-block px-3 py-1 rounded-full text-xs font-bold mb-3 ${
                  idx === 1
                    ? 'bg-purple-500 text-white'
                    : 'bg-slate-700 text-gray-300'
                }`}>
                  {item.badge}
                </div>
                <div className={`text-xl font-bold mb-2 ${
                  idx === 1 ? 'text-purple-300' : 'text-white'
                }`}>
                  {item.name}
                </div>
                <div className="text-sm text-gray-400">{item.desc}</div>
              </div>
            ))}
          </div>
          <p className="text-center text-gray-400 mt-6 text-sm">
            현장 8년 경력 매니저의 경험으로, <a href="#price" className="text-purple-400 hover:text-purple-300 underline">강남권 20곳 직접 비교</a> 후
            가장 만족도가 높은 시스템을 선정했습니다.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default SystemSection;

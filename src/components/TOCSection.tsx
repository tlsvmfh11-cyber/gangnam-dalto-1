import { motion } from 'framer-motion';
import { BookOpen, Info, Calendar, Users, CreditCard, HelpCircle } from 'lucide-react';

const TOCSection = () => {
  const tocItems = [
    { id: 'system', icon: Info, title: '달토 시스템 이해하기', subtitle: '하이퍼블릭이란?' },
    { id: 'reservation', icon: Calendar, title: '예약부터 입실까지', subtitle: '방문 전 체크리스트' },
    { id: 'choice', icon: Users, title: '초이스 시스템 완벽 가이드', subtitle: '선택 방법과 팁' },
    { id: 'price', icon: CreditCard, title: '투명한 가격 구조', subtitle: '숨김없는 요금 안내' },
    { id: 'faq', icon: HelpCircle, title: '자주 묻는 질문', subtitle: '궁금증 즉시 해결' }
  ];

  return (
    <section id="toc" className="py-20 bg-gradient-to-b from-black via-purple-950/20 to-black">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-900/30 border border-purple-500/30 mb-4">
            <BookOpen className="w-4 h-4 text-purple-400" />
            <span className="text-sm text-gray-300">빠른 목차</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-4">
            <span className="bg-gradient-to-r from-purple-400 to-slate-300 text-gradient">
              10분이면 이해하는
            </span>
            <br />
            <span className="glow-silver">강남 달토 완벽 가이드</span>
          </h2>
          <p className="text-gray-400 text-lg">
            아래 목차를 클릭하여 원하는 정보로 바로 이동하세요
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tocItems.map((item, idx) => (
            <motion.a
              key={item.id}
              href={`#${item.id}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="group relative p-6 rounded-2xl bg-gradient-to-br from-purple-900/40 to-slate-900/40 backdrop-blur-md border border-purple-500/20 hover:border-purple-500/60 transition-all duration-300 shadow-lg hover:shadow-purple-500/30"
            >
              {/* Icon */}
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-600 to-purple-800 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-purple-500/50">
                <item.icon className="w-7 h-7 text-white" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-purple-300 transition-colors">
                {item.title}
              </h3>
              <p className="text-gray-400 text-sm">
                {item.subtitle}
              </p>

              {/* Arrow */}
              <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity">
                <svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>

              {/* Number Badge */}
              <div className="absolute bottom-4 right-4 w-8 h-8 rounded-full bg-purple-900/50 border border-purple-500/30 flex items-center justify-center">
                <span className="text-purple-300 font-bold text-sm">{idx + 1}</span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TOCSection;

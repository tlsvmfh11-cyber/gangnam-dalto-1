import { motion } from 'framer-motion';
import { HelpCircle, ChevronDown } from 'lucide-react';
import { useState } from 'react';

interface FAQItem {
  category: string;
  question: string;
  answer: string;
}

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs: FAQItem[] = [
    {
      category: '시스템',
      question: '강남 달토 하이퍼블릭은 어떤 시스템인가요?',
      answer: '강남 달토는 하이퍼블릭 시스템으로, 테이블 착석 후 매니저님들이 순차적으로 입장하여 마음에 드는 분을 선택하는 방식입니다. 일반 룸살롱보다 자유로운 분위기와 합리적인 가격이 특징입니다.'
    },
    {
      category: '요금',
      question: '달토 이용 요금은 어떻게 되나요?',
      answer: '기본 세팅 비용은 인원수와 주대에 따라 달라지며, 일반적으로 1인당 10만원대부터 시작합니다. 정확한 견적은 방문 인원, 시간대, 요일에 따라 상이하므로 예약 시 상담을 통해 안내받으실 수 있습니다.'
    },
    {
      category: '예약',
      question: '예약은 어떻게 하나요?',
      answer: '전화 010-2303-3778로 연락주시면 방문 날짜, 시간, 인원수를 확인 후 예약이 진행됩니다. 주말과 금요일은 예약이 빠르게 마감되므로 최소 1~2일 전 예약을 권장합니다.'
    },
    {
      category: '초이스',
      question: '초이스는 몇 번 가능한가요?',
      answer: '기본 1회 초이스가 제공되며, 추가 초이스는 별도 비용으로 가능합니다. 첫 초이스 시 마음에 드는 매니저를 신중하게 선택하시면 만족도가 높습니다.'
    },
    {
      category: '방문정보',
      question: '드레스 코드가 있나요?',
      answer: '특별한 드레스 코드는 없으나, 지나치게 캐주얼한 복장(반바지, 슬리퍼)은 입장이 제한될 수 있습니다. 세미 캐주얼 이상의 복장을 권장합니다.'
    },
    {
      category: '방문정보',
      question: '주차는 가능한가요?',
      answer: '강남역 인근 공영주차장 또는 제휴 주차장 이용이 가능합니다. 발레파킹 서비스는 별도 문의 바랍니다. 대중교통 이용 시 강남역 10번 출구에서 도보 3분 거리입니다.'
    },
    {
      category: '예약',
      question: '몇 명부터 이용 가능한가요?',
      answer: '최소 2인부터 이용 가능하며, 룸 크기에 따라 2~12명까지 수용 가능합니다. 대규모 단체의 경우 사전 예약 필수입니다.'
    },
    {
      category: '시스템',
      question: '일반 룸살롱과 어떻게 다른가요?',
      answer: '룸살롱은 고정 테이블 1:1 서비스인 반면, 하이퍼블릭은 자유 선택 방식으로 더 편안한 분위기와 합리적인 가격이 장점입니다. 그룹 서비스 형태로 진행됩니다.'
    },
    {
      category: '요금',
      question: '예약금이 필요한가요?',
      answer: '예약금은 불필요합니다. 방문 시 현장 결제하시면 되며, 부득이한 사정으로 당일 취소 시에도 패널티는 없습니다.'
    },
    {
      category: '초이스',
      question: '초이스 시 어떤 기준으로 선택하나요?',
      answer: '외모도 중요하지만, 짧은 대화를 통해 분위기와 성격을 파악하는 것이 만족도를 높입니다. 서두르지 마시고 충분한 시간을 갖고 선택하세요.'
    }
  ];

  const categories = Array.from(new Set(faqs.map(faq => faq.category)));

  return (
    <section id="faq" className="py-20 bg-gradient-to-b from-black via-slate-950 to-black">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-900/30 border border-purple-500/30 mb-4">
            <HelpCircle className="w-4 h-4 text-purple-400" />
            <span className="text-sm text-gray-300">FAQ</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-6">
            <span className="bg-gradient-to-r from-purple-400 to-slate-300 text-gradient glow-purple">
              자주 묻는 질문
            </span>
            <br />
            <span className="text-white glow-silver">궁금증 즉시 해결</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            <strong className="text-white">강남 달토</strong> 이용 시 가장 많이 문의하시는 질문들을 정리했습니다.
            추가 문의사항은 <a href="tel:01023033778" className="text-purple-400 hover:text-purple-300 underline">010-2303-3778</a>로 연락주세요.
          </p>
        </motion.div>

        {/* Category Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category, idx) => (
            <div
              key={idx}
              className="px-4 py-2 rounded-full bg-purple-900/30 border border-purple-500/30 text-purple-300 text-sm font-semibold"
            >
              {category}
            </div>
          ))}
        </motion.div>

        {/* FAQ List */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className="group"
            >
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full p-6 rounded-2xl bg-gradient-to-br from-purple-900/20 to-slate-900/20 backdrop-blur-md border border-purple-500/20 hover:border-purple-500/50 transition-all duration-300 text-left"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="px-2.5 py-1 rounded-full bg-purple-600/30 border border-purple-500/30 text-purple-300 text-xs font-bold">
                        {faq.category}
                      </span>
                      <span className="text-purple-400 font-bold text-sm">Q{idx + 1}</span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-purple-300 transition-colors">
                      {faq.question}
                    </h3>
                  </div>
                  <motion.div
                    animate={{ rotate: openIndex === idx ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex-shrink-0"
                  >
                    <ChevronDown className="w-6 h-6 text-purple-400" />
                  </motion.div>
                </div>

                <motion.div
                  initial={false}
                  animate={{
                    height: openIndex === idx ? 'auto' : 0,
                    opacity: openIndex === idx ? 1 : 0
                  }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="pt-4 mt-4 border-t border-purple-500/20">
                    <p className="text-gray-400 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </motion.div>
              </button>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center bg-gradient-to-r from-purple-900/30 to-slate-900/30 backdrop-blur-md rounded-2xl p-8 border border-purple-500/30"
        >
          <HelpCircle className="w-12 h-12 text-purple-400 mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-white mb-3">
            더 궁금한 점이 있으신가요?
          </h3>
          <p className="text-gray-400 mb-6">
            전화 상담을 통해 <a href="#system" className="text-purple-400 hover:text-purple-300 underline">시스템부터</a>{' '}
            <a href="#price" className="text-purple-400 hover:text-purple-300 underline">가격까지</a> 자세히 안내해드립니다.
          </p>
          <a
            href="tel:01023033778"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-600 to-purple-700 rounded-full text-white font-bold text-lg shadow-lg shadow-purple-500/50 hover:shadow-purple-500/80 hover:scale-105 transition-all"
          >
            <HelpCircle className="w-5 h-5" />
            <span>전화 상담 받기</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQSection;

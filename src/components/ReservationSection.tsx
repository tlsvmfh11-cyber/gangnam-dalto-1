import { motion } from 'framer-motion';
import { Phone, Calendar, MapPin, CheckCircle2, AlertCircle, Clock } from 'lucide-react';

const ReservationSection = () => {
  const steps = [
    {
      step: '1',
      icon: Phone,
      title: '전화 상담',
      description: '010-2303-3778로 연락하여 방문 인원, 날짜, 시간대를 알려주세요.',
      time: '2~3분 소요',
      tip: '주말/금요일은 1~2일 전 예약 권장'
    },
    {
      step: '2',
      icon: Calendar,
      title: '예약 확정',
      description: '가능한 시간대와 룸 타입을 확인 후 예약이 확정됩니다.',
      time: '즉시 확정',
      tip: '예약금 없음, 당일 취소 가능'
    },
    {
      step: '3',
      icon: MapPin,
      title: '방문 안내',
      description: '강남역 10번 출구에서 도보 3분, 정확한 위치는 예약 시 안내됩니다.',
      time: '도보 3분',
      tip: '발레파킹 가능 (별도 문의)'
    },
    {
      step: '4',
      icon: CheckCircle2,
      title: '입실 완료',
      description: '프론트 체크인 후 배정된 룸으로 안내받으시면 즐거운 시간 시작!',
      time: '5분 이내',
      tip: '드레스 코드: 세미 캐주얼 이상'
    }
  ];

  const checklist = [
    '방문 인원수 확인 (2~12명)',
    '희망 날짜와 시간대 선택',
    '예산 범위 사전 확인',
    '교통편 결정 (대중교통/자차)',
    '복장 체크 (반바지/슬리퍼 불가)',
    '연락 가능한 전화번호 준비'
  ];

  return (
    <section id="reservation" className="py-20 bg-gradient-to-b from-black via-purple-950/10 to-black">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-900/30 border border-purple-500/30 mb-4">
            <Calendar className="w-4 h-4 text-purple-400" />
            <span className="text-sm text-gray-300">Reservation Guide</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-6">
            <span className="bg-gradient-to-r from-purple-400 to-slate-300 text-gradient glow-purple">
              예약부터 입실까지
            </span>
            <br />
            <span className="text-white glow-silver">4단계 완벽 프로세스</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            처음 방문하시는 분도 걱정 없이 <a href="#system" className="text-purple-400 hover:text-purple-300 underline">강남 달토 시스템</a>을 이용하실 수 있도록
            전 과정을 상세히 안내드립니다.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {steps.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="relative group"
            >
              {/* Connector Line */}
              {idx < steps.length - 1 && (
                <div className="hidden lg:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-purple-500/50 to-transparent z-0" />
              )}

              <div className="relative z-10 p-6 rounded-2xl bg-gradient-to-br from-purple-900/20 to-slate-900/20 backdrop-blur-md border border-purple-500/20 hover:border-purple-500/50 transition-all duration-300 h-full">
                {/* Step Number */}
                <div className="absolute -top-3 -right-3 w-10 h-10 rounded-full bg-gradient-to-br from-purple-600 to-purple-800 flex items-center justify-center font-bold text-white shadow-lg shadow-purple-500/50">
                  {item.step}
                </div>

                {/* Icon */}
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-600/40 to-purple-800/40 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <item.icon className="w-7 h-7 text-purple-300" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                <p className="text-gray-400 text-sm mb-3 leading-relaxed">{item.description}</p>

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-purple-300 text-sm">
                    <Clock className="w-4 h-4" />
                    <span>{item.time}</span>
                  </div>
                  <div className="flex items-start gap-2 text-gray-500 text-xs">
                    <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                    <span>{item.tip}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Pre-visit Checklist */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-slate-900/50 to-purple-900/30 backdrop-blur-md rounded-2xl p-8 border border-purple-500/30"
        >
          <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
            <CheckCircle2 className="w-7 h-7 text-purple-400" />
            <span>방문 전 체크리스트</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {checklist.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="flex items-start gap-3 p-4 rounded-xl bg-purple-900/20 border border-purple-500/10 hover:border-purple-500/30 transition-colors"
              >
                <CheckCircle2 className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
                <span className="text-gray-300">{item}</span>
              </motion.div>
            ))}
          </div>
          <div className="mt-6 pt-6 border-t border-purple-500/20 text-center">
            <p className="text-gray-400 mb-4">
              지난달 <strong className="text-purple-300">127건의 긍정 후기</strong>를 받았으며,
              초보자도 <a href="#faq" className="text-purple-400 hover:text-purple-300 underline">쉽게 이용</a>하실 수 있습니다.
            </p>
            <a
              href="tel:01023033778"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-purple-700 rounded-full text-white font-bold shadow-lg shadow-purple-500/50 hover:shadow-purple-500/80 hover:scale-105 transition-all"
            >
              <Phone className="w-5 h-5" />
              <span>지금 바로 예약하기</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ReservationSection;

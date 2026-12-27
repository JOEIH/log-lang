import { LandingHeader } from '@/components/layouts/LandingHeader';
import { FEATURES } from '@/lib/constants/landing';
import { cn } from '@/lib/utils';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function Start() {
  return (
    <div
      className="text-ink h-dvh overflow-y-auto bg-[#FBFBF9]"
      id="landing-scroll"
    >
      <LandingHeader />

      {/* Hero */}
      <section className="mx-auto flex max-w-290 flex-col items-center gap-[clamp(40px,6vw,64px)] px-[clamp(18px,4vw,40px)] pt-[clamp(56px,10vw,112px)]">
        <div className="flex max-w-180 flex-col items-center gap-5.5 text-center">
          <span className="font-mono text-xs font-medium tracking-[.08em] text-[#8A5A2B]">
            READ · DRAG · SAVE
          </span>
          <h1 className="text-deep font-serif text-[clamp(32px,5.4vw,56px)] leading-[1.3] font-bold text-balance break-keep">
            드래그하면,
            <br />
            그대로 나의 단어장이 됩니다
          </h1>
          <p className="max-w-135 text-[clamp(15px,1.6vw,17px)] leading-[1.75] text-pretty break-keep">
            원어 문서를 읽다가 막히는 부분이 있나요?
            <br />
            PDF를 업로드하고 모르는 문장을 드래그해보세요. <br />
            스스로 해석하고 싶은 문장과 단어를 저장해 나만의 단어장을
            만들어보세요.
          </p>
          <Link
            href="/login"
            className="bg-deep text-on-deep mt-1.5 flex h-13 items-center gap-2.5 rounded-[13px] px-6.5 text-[15.5px] font-semibold shadow-[0_10px_24px_-10px_rgba(49,59,38,0.6)] transition hover:-translate-y-px hover:bg-[#252D1C]"
          >
            무료로 시작하기
            <ArrowRight
              size={16}
              strokeWidth={2}
            />
          </Link>
        </div>

        <div className="relative w-full">
          <div
            aria-hidden
            className="bg-accent absolute inset-x-[6%] top-[14%] bottom-[-6%] rounded-[40px] opacity-15 blur-[60px]"
          />
          <Image
            src="/landing/0.png"
            alt="PDF에서 문장을 드래그해 번역하고, 오른쪽 패널에서 결과를 확인하는 LogLang 파일 화면"
            width={1800}
            height={1028}
            priority
            className="border-line relative h-auto w-full rounded-2xl border shadow-[0_30px_70px_-30px_rgba(40,44,30,0.45),0_2px_6px_rgba(0,0,0,0.04)]"
          />
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto flex max-w-290 flex-col gap-[clamp(72px,10vw,128px)] px-[clamp(18px,4vw,40px)] pt-[clamp(88px,12vw,160px)]">
        <div className="flex flex-col items-center gap-3 text-center">
          <span className="font-mono text-xs font-medium tracking-[.08em] text-[#8A5A2B]">
            NOT JUST TRANSLATION
          </span>
          <h2 className="text-deep font-serif text-[clamp(24px,3.4vw,34px)] leading-[1.4] font-bold tracking-[-0.02em] text-balance break-keep">
            LogLang은 단순 번역이 아니라,
            <br />
            언어 학습을 돕는 서비스입니다
          </h2>
          <p className="max-w-120 text-[15px] leading-[1.7] text-pretty break-keep text-[#6F6C5C]">
            번역한 문장은 사라지지 않고 노트와 단어장에 쌓입니다.
            <br /> 언제든 다시 읽고 해석해 볼 수 있어요.
          </p>
        </div>

        {FEATURES.map((f, i) => {
          const flip = i % 2 === 1;
          return (
            <article
              key={f.no}
              className={cn(
                'grid grid-cols-1 items-center gap-[clamp(28px,5vw,72px)]',
                flip
                  ? 'min-[860px]:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]'
                  : 'min-[860px]:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]'
              )}
            >
              <div
                className={cn(
                  'flex max-w-110 flex-col gap-4',
                  flip && 'min-[860px]:order-2'
                )}
              >
                <div className="flex items-center gap-2.5">
                  <span className="text-accent font-mono text-[13px] font-medium">
                    {f.no}
                  </span>
                  <span className="bg-line h-px w-6" />
                  <span className="text-[13px] font-semibold text-[#8A5A2B]">
                    {f.tag}
                  </span>
                </div>
                <h3 className="text-deep font-serif text-[clamp(22px,2.6vw,28px)] leading-[1.4] font-bold tracking-[-0.02em] text-balance break-keep">
                  {f.title}
                </h3>
                <p className="text-[15.5px] leading-[1.8] text-pretty break-keep">
                  {f.body}
                </p>
              </div>

              <div
                className={cn(
                  'bg-surface min-w-0 rounded-[20px] border border-[#E7E5DA] p-[clamp(10px,1.6vw,18px)]',
                  flip && 'min-[860px]:order-1'
                )}
              >
                <div
                  role="img"
                  aria-label={f.alt}
                  className="border-line w-full rounded-xl border bg-white bg-no-repeat shadow-[0_14px_34px_-18px_rgba(40,44,30,0.35)]"
                  style={{
                    aspectRatio: f.ratio,
                    backgroundImage: `url(${f.src})`,
                    backgroundSize: f.size,
                    backgroundPosition: f.pos
                  }}
                />
              </div>
            </article>
          );
        })}
      </section>

      {/* Closing CTA */}
      <section className="mx-auto max-w-290 px-[clamp(18px,4vw,40px)] pt-[clamp(96px,12vw,160px)] pb-[clamp(56px,8vw,88px)]">
        <div className="bg-deep flex flex-col items-center gap-5.5 rounded-3xl px-6 py-[clamp(48px,7vw,80px)] text-center">
          <h2 className="text-on-deep font-serif text-[clamp(24px,3.4vw,28px)] font-bold tracking-[-0.02em] break-keep">
            번역기가 필요하지 않을 때까지 LogLang과 함께해요. <br />
            지금 읽고 있는 문서부터 시작해 볼까요?
          </h2>
          <p className="text-[15px] break-keep text-[#D9D7C8]">
            구글 계정 하나면 바로 시작할 수 있어요.
          </p>
          <Link
            href="/login"
            className="bg-accent mt-1 flex h-12.5 items-center gap-2.5 rounded-xl px-6 text-[15px] font-bold text-white transition hover:-translate-y-px hover:bg-[#CC9459]"
          >
            무료로 시작하기
            <ArrowRight
              size={16}
              strokeWidth={2}
            />
          </Link>
        </div>
      </section>

      <footer className="border-line border-t">
        <div className="mx-auto flex max-w-290 flex-wrap items-center gap-x-5 gap-y-2.5 px-[clamp(18px,4vw,40px)] py-6 text-[12.5px] text-[#6F6C5C]">
          <span>© 2026 LogLang</span>
          <div className="flex-1" />
          <Link
            href="/terms"
            className="hover:text-deep"
          >
            이용약관
          </Link>
          <Link
            href="/privacy"
            className="hover:text-deep"
          >
            개인정보처리방침
          </Link>
        </div>
      </footer>
    </div>
  );
}

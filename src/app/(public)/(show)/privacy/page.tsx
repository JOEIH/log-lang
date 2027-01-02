'use client';

import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function Privacy() {
  const router = useRouter();

  return (
    <main className="text-primary mx-auto max-w-3xl bg-[#FBFBF9] px-5 py-10 leading-7 [&_h1]:mb-4 [&_h1]:text-2xl [&_h1]:font-bold [&_h2]:mt-8 [&_h2]:mb-2 [&_h2]:text-lg [&_h2]:font-bold [&_p]:mb-3 [&_ul]:mb-3 [&_ul]:list-disc [&_ul]:pl-5">
      {/* 뒤로가기 */}
      <Button
        variant="ghost"
        onClick={() => router.back()}
        className="-ml-3 text-gray-400"
      >
        <ArrowLeft size={14} />
        뒤로
      </Button>

      <h1 className="mt-3">개인정보 처리방침</h1>
      <p>
        로그랭은 이용자의 개인정보를 보호하기 위하여 「개인정보 보호법」
        제30조에 따라 다음과 같이 개인정보 처리방침을 공개합니다.
      </p>

      <h2 className="text-lg font-semibold">1. 수집 정보</h2>
      <ul>
        <li>회원 가입: Google 이메일 주소, 가입일</li>
        <li>
          PDF 보관 및 열람: PDF 파일(업로드 후 90일까지), 파일명과 업로드 일시
        </li>
        <li>
          번역, 단어장, 노트: 선택한 단어와 문장, 번역 결과, 번역 언어, 단어
          위치, 암기 여부, 노트 제목, 저장 일시
        </li>
        <li>
          번역 사용량 관리: 번역 글자 수, 번역 언어, 저장된 번역 재사용 여부,
          이용 일시
        </li>
        <li>오류 확인 및 보안: IP 주소, 브라우저와 기기 정보, 접속 일시</li>
        <li>문의 처리: 문의 내용</li>
      </ul>

      <h2 className="text-lg font-semibold">2. 제3자 제공</h2>
      <p>
        운영자는 이용자의 동의나 법률의 특별한 규정이 있는 경우를 제외하고
        개인정보를 제3자에게 제공하지 않습니다.
      </p>

      <h2 className="text-lg font-semibold">3. 처리위탁 및 국외 이전</h2>
      <p>
        운영자는 서비스 이용계약의 이행을 위하여 「개인정보 보호법」 제28조의8
        제1항 제3호에 따라 다음과 같이 개인정보의 처리를 국외 업체에 위탁합니다.
        개인정보는 이용자가 서비스를 이용할 때 암호화된 네트워크로 전송됩니다.
      </p>
      <ul>
        <li>
          Supabase
          <ul>
            <li>위탁 업무: 회원 인증, 데이터베이스 운영</li>
            <li>이전 항목: PDF 파일과 문의 내용을 제외한 정보 </li>
            <li>이전 국가: South Asia (Mumbai)</li>
            <li>보유 기간: 제1조의 보유 기간</li>
          </ul>
        </li>
        <li>
          Cloudflare
          <ul>
            <li>위탁 업무: PDF 파일 보관 및 전송</li>
            <li>이전 항목: PDF 파일, IP 주소</li>
            <li>이전 국가: 미국, 유럽연합, Asia-Pacific (APAC)</li>
            <li>
              보유 기간: PDF 파일은 업로드 후 최대 90일, IP 주소는 Cloudflare의
              개인정보 처리방침에 따름
            </li>
          </ul>
        </li>
        <li>
          Vercel
          <ul>
            <li>위탁 업무: 웹 서비스 호스팅</li>
            <li>
              이전 항목: IP 주소, 브라우저와 기기 정보, 접속 일시, 서비스 요청에
              포함된 정보
            </li>
            <li>이전 국가: 미국</li>
            <li>보유 기간: Vercel의 개인정보 처리방침에 따름</li>
          </ul>
        </li>
        <li>
          DeepL SE
          <ul>
            <li>위탁 업무: 기계번역</li>
            <li>이전 항목: 번역을 위하여 선택한 단어와 문장</li>
            <li>이전 국가: 독일</li>
            <li>
              보유 기간: DeepL SE의 약관에 따르며, 기간 제한 없이 보관되거나
              서비스 개선에 이용될 수 있음
            </li>
          </ul>
        </li>
      </ul>
      <p>
        <strong className="text-red-500">
          개인정보가 포함된 문장은 번역하지 마세요.
        </strong>{' '}
        번역 기능을 사용하지 않으면 DeepL SE로의 이전을 거부할 수 있습니다. 그
        밖의 이전은 가입하지 않거나 회원 탈퇴를 통해 거부할 수 있으며, 이 경우
        서비스를 이용할 수 없습니다.
      </p>

      <h2 className="text-lg font-semibold">4. 개인정보 파기 절차 및 방법</h2>
      <p>
        회원 탈퇴 시 수집된 개인정보(Google 이메일) 및 업로드한 PDF 파일, 저장
        내역 등 이용 정보를 지체 없이 삭제합니다.
      </p>
      <p>
        20자 이하의 번역 원문과 결과는 번역 재사용을 위하여 이용자를 식별할 수
        있는 정보 없이 별도로 보관하며, 회원 탈퇴 후에도 남을 수 있습니다.
      </p>

      <h2 className="text-lg font-semibold">5. 쿠키</h2>
      <p>
        본 서비스는 로그인 상태를 유지하기 위하여 쿠키를 사용하고, 선택한 번역
        언어를 이용자의 브라우저에만 저장합니다. 브라우저 설정의 개인정보 보호
        메뉴에서 쿠키를 차단하거나 사이트 데이터를 삭제할 수 있으며, 쿠키를
        차단하면 로그인할 수 없습니다.
      </p>

      <h2 className="text-lg font-semibold">6. 권익침해 구제방법</h2>
      <ul>
        <li>개인정보침해 신고센터: 118 (privacy.kisa.or.kr)</li>
        <li>개인정보 분쟁조정위원회: 1833-6972 (www.kopico.go.kr)</li>
        <li>경찰청: 182 (ecrm.police.go.kr)</li>
      </ul>

      <h2 className="text-lg font-semibold">7. 개인정보 보호책임자</h2>
      <ul>
        <li>이메일: joh73459@gmail.com</li>
      </ul>

      <h2 className="text-lg font-semibold">8. 처리방침 변경</h2>
      <p>
        이 개인정보 처리방침은 2027년 1월 1일부터 적용됩니다. 내용을 변경하는
        경우 시행 7일 전부터 서비스 공지사항을 통하여 알립니다.
      </p>
    </main>
  );
}

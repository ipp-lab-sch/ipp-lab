# IPP Lab. 홈페이지 관리 및 인수인계 매뉴얼

순천향대학교 지능형공정플랫폼 연구실의 공식 홈페이지 관리 안내입니다.

- 홈페이지: https://ipp-lab-sch.github.io/ipp-lab/
- GitHub 저장소: https://github.com/ipp-lab-sch/ipp-lab

## 1. 후임 연구원에게 관리 권한 부여

1. 후임 연구원이 자신의 GitHub 계정을 준비합니다.
2. 저장소 소유자가 [Collaborators 설정](https://github.com/ipp-lab-sch/ipp-lab/settings/access)에서 Add people을 선택합니다.
3. 후임의 GitHub 사용자 이름을 검색하고 초대합니다.
4. 후임이 초대를 수락하고 저장소 접근 및 수정 권한을 확인합니다.

개인 계정 비밀번호나 인증 코드를 공유하지 않습니다. 저장소의 소유권 및 복구 수단은 연구실에서 지속적으로 관리할 수 있도록 별도로 관리합니다. 일반 협업 권한과 소유자/관리자 권한은 다를 수 있습니다.

## 2. ChatGPT로 홈페이지 수정하기

1. 본인의 ChatGPT에 GitHub를 연결합니다.
2. `ipp-lab-sch/ipp-lab` 저장소의 접근 및 수정 권한을 확인합니다.
3. 아래 예시처럼 수정할 내용과 변경 범위를 전달합니다. 논문 DOI, 사진 등 필요한 자료를 함께 제공하면 됩니다.
4. 변경 내용을 검토한 후 main 브랜치에 반영합니다. GitHub 연결 기능이 사용 불가능한 경우 저장소에서 직접 수정하거나 Git을 사용할 수 있습니다.

### 요청 예시

> ipp-lab-sch/ipp-lab 저장소의 연구실 홈페이지를 수정해 주세요. 현재 레이아웃과 한영 전환은 유지하고, Publications에 첨부한 논문을 추가해 주세요. 논문 제목, 저자, 저널, 연도, 권·페이지(또는 논문 번호), DOI를 확인하고 최신 연도 검색 필터도 필요하면 업데이트해 주세요. 수정 후 배포 결과를 확인해 주세요.

> People 페이지의 구성원 정보를 수정하고 전달한 사진을 추가해 주세요. 한국어와 영어 모두 같은 정보를 표시하도록 하고, 다른 페이지는 변경하지 마세요.

## 3. 파일 구성

| 파일 | 역할 |
| --- | --- |
| index.html | 홈, 구성원, 연구, 논문, 뉴스, 모집, 연락처 등 기본 콘텐츠 |
| translations.js | 영어 문구에 대응하는 한국어 번역 |
| app.js | 페이지 이동, 연구 분야 상세 설명, 논문 필터 및 검색, 언어 전환 |
| style.css | 디자인, 색상, 글꼴, 모바일 화면 |
| assets/ | 배경 이미지, 교수님 사진, 오픈랩 포스터 등 |
| .nojekyll | 정적 사이트를 그대로 배포하기 위한 설정 |

새 콘텐츠를 추가할 때 영문 원문과 한국어 번역을 함께 수정합니다. 실제 논문 제목과 저널명은 원문 표기를 유지해도 됩니다. 새해의 논문을 추가하면 연도 버튼 및 필터도 확인합니다.

## 4. 배포 설정

[GitHub Pages 설정](https://github.com/ipp-lab-sch/ipp-lab/settings/pages)에서 다음 값을 유지합니다.

- Source: Deploy from a branch
- Branch: main
- Folder: / (root)
- Custom domain: 별도 도메인이 없는 경우 공란

main에 변경 사항이 반영되면 자동으로 배포됩니다. [Actions](https://github.com/ipp-lab-sch/ipp-lab/actions)에서 pages build and deployment 결과를 확인한 뒤 실제 홈페이지를 새로고침합니다.

## 5. 업데이트 전후 체크리스트

- 교수님이나 연구실 담당자의 확인을 받은 공개 정보만 추가합니다.
- 연구비, 모집 지원 조건, 과제 선정 여부 및 기간을 확인합니다.
- 논문 DOI와 제목, 저자, 출판 연도를 확인합니다.
- 한국어 및 영어 화면의 정보가 일치하는지 확인합니다.
- PC 및 모바일에서 메뉴, 사진, 링크, 검색이 작동하는지 확인합니다.
- 배포 오류나 잘못된 수정이 발생하면 변경 이력에서 문제가 된 커밋을 확인하고 이전 내용을 복구하거나 해당 커밋을 되돌립니다. 다른 사람의 작업을 덮어쓰는 강제 푸시는 피합니다.
- 이 저장소는 공개되어 있으므로 계정 비밀번호, 토큰, 미공개 연구데이터, 개인 서류를 올리지 않습니다.

## 참고

- [GitHub 협업자 초대 공식 가이드](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/repository-access-and-collaboration/inviting-collaborators-to-a-personal-repository)
- [GitHub Pages 배포 공식 가이드](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

The page will reload if you make edits.\
You will also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can’t go back!**

If you aren’t satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you’re on your own.

You don’t have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn’t feel obligated to use this feature. However we understand that this tool wouldn’t be useful if you couldn’t customize it when you are ready for it.

## b.stage 투표 수집

- `lib/votes.ts`의 네 투표 ID에 대해 전체 후보를 수집합니다.
- 투표 종료로 `/api/crawl-votes` 크론은 제거했습니다. 수집·조회 코드와 관리자 화면은 유지합니다.
  기존 `/api/crawl`은 매시 5분에 실행합니다. 투표 수집을 재개하려면 `*/10 * * * *` 크론을 별도로 등록하세요.
- 기존 `REDIS_URL`을 사용합니다. `CRON_SECRET`이 설정되어 있으면 수집 요청에
  `Authorization: Bearer <CRON_SECRET>`이 필요합니다. Vercel 크론이 이 헤더를 전달합니다.
- `votes:bstage:{투표ID}:latest`는 최신 JSON,
  `votes:bstage:{투표ID}:history`는 10분별 JSON을 저장하는 Sorted Set입니다.
  점수와 `hour` 필드는 해당 10분 구간 시작의 Unix 초이며 `updated_at`은 실제 수집 시작 시각(KST)입니다.
  기존 정각·30분 이력과 필드명을 유지하므로 데이터 이관 없이 함께 조회합니다.
- 같은 10분 구간의 재실행은 해당 구간의 스냅샷을 교체합니다. 더 오래된 요청의 결과가
  최신 결과를 덮어쓰지 않도록 Redis Lua로 원자적으로 저장합니다.
- 수집할 때 30일 이전 이력을 삭제합니다. 최신값에는 TTL이 없습니다.
  수집 실패·득표수 비공개·후보 누락은 기존 값을 유지하고 오류 로그를 남깁니다.
  일부 투표만 실패하면 성공한 투표는 저장하되 수집 API는 HTTP 500과 투표별 결과를 반환합니다.
- `npm run cron:on`은 차트 크론을 등록하고, `npm run cron:off`는 모든 크론을 제거합니다. 투표 크론은 자동으로 재등록하지 않습니다.
  변경한 설정은 배포 후 적용됩니다. 10분 주기 실행을 지원하는 배포 플랜이 필요합니다.
- 투표 자동 수집은 중단된 상태이며, 크론 설정 변경은 배포 후 적용됩니다.

조회 예시 (`pollId` 필수, 시간은 KST `YYYY-MM-DDTHH:mm`, 분은 `00`, `10`, `20`, `30`, `40`, `50`):

```text
GET /api/votes?pollId=6b1ac171e1a68d9c7d289832
GET /api/votes?pollId=6b1ac171e1a68d9c7d289832&at=2026-12-19T15:30
GET /api/votes?pollId=6b1ac171e1a68d9c7d289832&from=2026-12-19T09:00&to=2026-12-19T15:30
```

기간 조회는 `to`의 10분 구간까지 포함합니다. `to`를 생략하면 현재까지 조회합니다.
기존 `YYYY-MM-DDTHH` 형식도 지원합니다. 분을 생략한 `at`은 해당 시간의 첫 기록을,
분을 생략한 `to`는 해당 시간 전체(00~50분)를 포함합니다.
실패 시 최신값이 유지되므로 화면에서는 `updated_at`을 기준으로 데이터 시각을 표시하세요.
사이트 내부 공개 API를 사용하므로 제공 측 응답 구조가 바뀌면 수집 코드를 수정해야 합니다.

검증: `npm run test:votes`

관리자 화면: `/admin/votes` (기존 `/admin/lvbusan`과 동일한 `ADMIN_PASSWORD`).
투표 탭, KST 날짜 범위, 후보 필터로 10분별 누적 득표수와 직전 저장 대비 증감을 조회합니다.
처음에는 오늘 기록을 표시하며, `전체 기간`으로 보관된 이력 전체를 볼 수 있습니다.
비교 기준은 필터 적용 전의 직전 저장 시점입니다. `10분 전 대비`, `1시간 30분 전 대비`처럼 간격을 표시하고,
비교할 후보 기록이 없으면 `—`, 변동이 없으면 `0표`로 표시합니다.
관리자 조회는 `/api/votes?admin=1&pollId=...`에 `x-admin-password` 헤더를 보내며,
응답은 캐시하지 않습니다. 기존 공개 `/api/votes` 조회는 그대로 유지됩니다.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

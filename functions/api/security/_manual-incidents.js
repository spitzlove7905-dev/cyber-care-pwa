// Manual records: major personal-information leaks, verified against primary announcements.
// Kept separate from the upstream automatic collection; merged at read time in [[path]].js.
// Stage 1 (26) + Stage 2 (8) + Stage 3 (31) + weekly catch-up (1) = 66 records (2026-12-14).
export default [
 {
  "id": "f20e49d08153e043243fb1fc6256707c8d9dc10cb3da90471dd747640615f4fb",
  "eventId": "manual:https://www.benesse.co.jp/customer/bcinfo/01",
  "title": "ベネッセ：顧客情報約3,504万件分が名簿業者へ売却される",
  "organization": "ベネッセコーポレーション",
  "organizationReading": "べねっせこーぽれーしょん",
  "occurredAt": null,
  "publishedAt": "2014-07-09",
  "updatedAt": null,
  "sourceUpdatedAt": null,
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "cve": null,
  "summary": "ベネッセコーポレーションは2014年7月9日、進研ゼミや『こどもちゃれんじ』などの利用者や保護者の情報が外部に漏れたと発表しました。その後の調査で、グループ会社の業務委託先の元社員が情報を持ち出し、約3,504万件分の情報が名簿業者3社へ売却されていたことが分かりました（実際に被害を受けた件数は約2,895万件と推計されています）。クレジットカード情報が売却された事実は確認されていません。",
  "action": "パスワードは漏えいの対象ではありません。ベネッセや学校などを名乗る不審な電話・メール・郵便物には注意し、個人情報を安易に教えないでください。子どもの氏名や生年月日を知っている相手からの連絡でも、公式の窓口で確認してから対応してください。",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "cvss": null,
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください",
  "state": "注意",
  "attackType": "個人情報漏えい",
  "damage": "進研ゼミ・こどもちゃれんじ等のサービス登録者と保護者・子どもの氏名、性別、生年月日、郵便番号、住所、電話番号、FAX番号、出産予定日（一部）、メールアドレス（一部）。約3,504万件分が名簿業者へ売却（実態推計約2,895万件）。クレジットカード情報は含まれていない",
  "responseStatus": "公式情報の対処案内を確認",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "sources": [
   {
    "url": "https://www.benesse.co.jp/customer/bcinfo/01",
    "name": "ベネッセコーポレーション公式サイト（事故概要）",
    "checkedAt": "2026-11-23"
   },
   {
    "url": "https://f.irbank.net/pdf/20140910/140120140910043128.pdf",
    "name": "ベネッセホールディングス調査報告書（2014年9月10日）",
    "checkedAt": "2026-11-23"
   }
  ],
  "translations": {
   "ja": {
    "summary": "ベネッセコーポレーションは2014年7月9日、進研ゼミや『こどもちゃれんじ』などの利用者や保護者の情報が外部に漏れたと発表しました。その後の調査で、グループ会社の業務委託先の元社員が情報を持ち出し、約3,504万件分の情報が名簿業者3社へ売却されていたことが分かりました（実際に被害を受けた件数は約2,895万件と推計されています）。クレジットカード情報が売却された事実は確認されていません。",
    "action": "パスワードは漏えいの対象ではありません。ベネッセや学校などを名乗る不審な電話・メール・郵便物には注意し、個人情報を安易に教えないでください。子どもの氏名や生年月日を知っている相手からの連絡でも、公式の窓口で確認してから対応してください。"
   },
   "en": {}
  },
  "translationStatus": {
   "ja": {
    "summary": "original",
    "action": "original"
   },
   "en": {
    "summary": "pending",
    "action": "pending"
   }
  }
 },
 {
  "id": "c59f466a519642a184c39d3a4f1ebe279d944e62c5b5089423bba3ea4042722a",
  "eventId": "manual:https://www.mhlw.go.jp/kinkyu/dl/150603-01.pdf",
  "title": "日本年金機構：不正アクセスで年金情報約125万件が流出",
  "organization": "日本年金機構",
  "organizationReading": "にっぽんねんきんきこう",
  "occurredAt": null,
  "publishedAt": "2015-06-01",
  "updatedAt": null,
  "sourceUpdatedAt": null,
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "cve": null,
  "summary": "日本年金機構は2015年6月1日、ウイルス付きのメールによる不正アクセスで、年金加入者などの情報約125万件が外部に流出したと発表しました。流出したのは基礎年金番号と氏名、生年月日、住所の組み合わせで、年金の支給額や振込先の口座番号は含まれていません。",
  "action": "パスワードは漏えいの対象ではありません。日本年金機構や市役所などを名乗り、基礎年金番号や口座情報を聞き出そうとする電話や訪問、メールには注意してください。不審に思ったらその場で答えず、年金事務所などの公式窓口に自分から連絡して確認してください。",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "cvss": null,
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください",
  "state": "注意",
  "attackType": "個人情報漏えい",
  "damage": "約125万件。基礎年金番号・氏名のみ約3.1万件／基礎年金番号・氏名・生年月日約116.7万件／基礎年金番号・氏名・生年月日・住所約5.2万件。年金支給額や振込先口座番号は含まれていない",
  "responseStatus": "公式情報の対処案内を確認",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "sources": [
   {
    "url": "https://www.mhlw.go.jp/kinkyu/dl/150603-01.pdf",
    "name": "厚生労働省「日本年金機構における不正アクセスによる情報流出事案に関するQ＆A」",
    "checkedAt": "2026-11-23"
   }
  ],
  "translations": {
   "ja": {
    "summary": "日本年金機構は2015年6月1日、ウイルス付きのメールによる不正アクセスで、年金加入者などの情報約125万件が外部に流出したと発表しました。流出したのは基礎年金番号と氏名、生年月日、住所の組み合わせで、年金の支給額や振込先の口座番号は含まれていません。",
    "action": "パスワードは漏えいの対象ではありません。日本年金機構や市役所などを名乗り、基礎年金番号や口座情報を聞き出そうとする電話や訪問、メールには注意してください。不審に思ったらその場で答えず、年金事務所などの公式窓口に自分から連絡して確認してください。"
   },
   "en": {}
  },
  "translationStatus": {
   "ja": {
    "summary": "original",
    "action": "original"
   },
   "en": {
    "summary": "pending",
    "action": "pending"
   }
  }
 },
 {
  "id": "fe411a3e86dacf2b86f8a51c96064af0bfcec0291cc3454466402ad9940ef670",
  "eventId": "manual:https://www.jal.co.jp/info/other/140924.html",
  "title": "日本航空：JALマイレージバンク会員情報の漏えい（最終報告で4,131名分を確認）",
  "organization": "日本航空（JALマイレージバンク）",
  "organizationReading": "にっぽんこうくう",
  "occurredAt": null,
  "publishedAt": "2014-09-24",
  "updatedAt": null,
  "sourceUpdatedAt": null,
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "cve": null,
  "summary": "日本航空は2014年9月24日、JALマイレージバンクの会員情報が漏れた可能性があると発表しました。当初は最大約75万件の可能性とされましたが、2015年1月21日の最終報告で、実際に漏えいが確認されたのは会員4,131名分と確定しました。クレジットカード番号とJMBパスワードの漏えいはありませんでした。",
  "action": "JMBパスワードは漏えいの対象ではありません。JALを名乗るメールや電話で、会員番号や個人情報を聞き出そうとする連絡には注意してください。心当たりのない連絡は、公式サイトや公式の窓口で確認してから対応してください。",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "cvss": null,
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください",
  "state": "注意",
  "attackType": "個人情報漏えい",
  "damage": "漏えいが確認されたのはJMB会員4,131名分（初報では最大約75万件の可能性）。会員番号、入会年月日、氏名、生年月日、性別、自宅の郵便番号・住所・電話番号・FAX番号、勤務先情報、メールアドレス。クレジットカード番号とJMBパスワードは含まれていない",
  "responseStatus": "公式情報の対処案内を確認",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "sources": [
   {
    "url": "https://www.jal.co.jp/info/other/140924.html",
    "name": "日本航空 公式発表（最終報告）",
    "checkedAt": "2026-11-23"
   }
  ],
  "translations": {
   "ja": {
    "summary": "日本航空は2014年9月24日、JALマイレージバンクの会員情報が漏れた可能性があると発表しました。当初は最大約75万件の可能性とされましたが、2015年1月21日の最終報告で、実際に漏えいが確認されたのは会員4,131名分と確定しました。クレジットカード番号とJMBパスワードの漏えいはありませんでした。",
    "action": "JMBパスワードは漏えいの対象ではありません。JALを名乗るメールや電話で、会員番号や個人情報を聞き出そうとする連絡には注意してください。心当たりのない連絡は、公式サイトや公式の窓口で確認してから対応してください。"
   },
   "en": {}
  },
  "translationStatus": {
   "ja": {
    "summary": "original",
    "action": "original"
   },
   "en": {
    "summary": "pending",
    "action": "pending"
   }
  }
 },
 {
  "id": "57c2c7c25c25bed23663ce4e9e925d3f8cdd84b8c1e22e35f1223cb85fe2fb58",
  "eventId": "manual:https://www.uniqlo.com/jp/ja/contents/corp/press-release/2019/05/19051409_uniqlo.html",
  "title": "ユニクロ・GU公式オンラインストア：不正ログイン461,091件、個人情報が閲覧された可能性",
  "organization": "ファーストリテイリング（ユニクロ・GU）",
  "organizationReading": "ふぁーすとりていりんぐ",
  "occurredAt": null,
  "publishedAt": "2019-05-13",
  "updatedAt": null,
  "sourceUpdatedAt": null,
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "cve": null,
  "summary": "ファーストリテイリングは2019年5月、ユニクロとGUの公式オンラインストアで、461,091件のアカウントに不正なログインがあったと発表しました。登録していた氏名や住所、購入履歴などが、第三者に見られた可能性があります。ユニクロ・GUからパスワードそのものが漏れたわけではありません。",
  "action": "この件はパスワードの漏えいではなく不正ログインです。ただし、他のサービスと同じパスワードを使い回していると、同じようにログインされるおそれがあります。ユニクロ・GUや他のサービスで使い回しているパスワードがあれば、変更してください。ユニクロ・GUを名乗る不審なメールにも注意してください。",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "cvss": null,
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください",
  "state": "注意",
  "attackType": "個人情報漏えい",
  "damage": "不正ログインが確認された461,091件のアカウントについて、氏名、住所、電話番号・携帯電話番号、メールアドレス、性別、生年月日、購入履歴、配送先情報、クレジットカード情報の一部（カード名義人・有効期限・番号の一部）、『マイサイズ』登録情報（氏名・サイズ）が閲覧された可能性",
  "responseStatus": "公式情報の対処案内を確認",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "sources": [
   {
    "url": "https://www.uniqlo.com/jp/ja/contents/corp/press-release/2019/05/19051409_uniqlo.html",
    "name": "ファーストリテイリング公式プレスリリース（2019年5月）",
    "checkedAt": "2026-11-23"
   }
  ],
  "translations": {
   "ja": {
    "summary": "ファーストリテイリングは2019年5月、ユニクロとGUの公式オンラインストアで、461,091件のアカウントに不正なログインがあったと発表しました。登録していた氏名や住所、購入履歴などが、第三者に見られた可能性があります。ユニクロ・GUからパスワードそのものが漏れたわけではありません。",
    "action": "この件はパスワードの漏えいではなく不正ログインです。ただし、他のサービスと同じパスワードを使い回していると、同じようにログインされるおそれがあります。ユニクロ・GUや他のサービスで使い回しているパスワードがあれば、変更してください。ユニクロ・GUを名乗る不審なメールにも注意してください。"
   },
   "en": {}
  },
  "translationStatus": {
   "ja": {
    "summary": "original",
    "action": "original"
   },
   "en": {
    "summary": "pending",
    "action": "pending"
   }
  }
 },
 {
  "id": "35f7ad49167c11c4b3f4344f10a16e31acf115d99089654844969202ccf32480",
  "eventId": "manual:https://www.nintendo.co.jp/support/information/2020/0424.html",
  "title": "任天堂：ニンテンドーネットワークID（NNID）合計約30万アカウントに不正ログインの可能性",
  "organization": "任天堂",
  "organizationReading": "にんてんどう",
  "occurredAt": null,
  "publishedAt": "2020-04-24",
  "updatedAt": null,
  "sourceUpdatedAt": null,
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "cve": null,
  "summary": "任天堂は2020年4月24日、ニンテンドーネットワークID（NNID）に不正なログインを受けた可能性があると発表しました。当初は約16万アカウントとされましたが、追加調査で約14万アカウントが分かり、合計約30万アカウントになりました。クレジットカード情報は含まれていません。実際に不正な取引が行われた可能性があるのは全体の1％未満とされています。",
  "action": "この件はパスワードの漏えいではなく不正ログインです。ニンテンドーアカウントでは二段階認証を設定してください。また、NNIDやニンテンドーアカウントと同じパスワードを他のサービスで使い回していた人は、そのパスワードを変更してください。",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "cvss": null,
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください",
  "state": "注意",
  "attackType": "個人情報漏えい",
  "damage": "合計約30万アカウント。NNIDのニックネーム、生年月日、国／地域、メールアドレス。連携するニンテンドーアカウントの氏名、生年月日、性別、国／地域、メールアドレスも閲覧された可能性。クレジットカード番号は含まれていない",
  "responseStatus": "公式情報の対処案内を確認",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "sources": [
   {
    "url": "https://www.nintendo.co.jp/support/information/2020/0424.html",
    "name": "任天堂 公式サポート発表（2020年4月24日）",
    "checkedAt": "2026-11-23"
   }
  ],
  "translations": {
   "ja": {
    "summary": "任天堂は2020年4月24日、ニンテンドーネットワークID（NNID）に不正なログインを受けた可能性があると発表しました。当初は約16万アカウントとされましたが、追加調査で約14万アカウントが分かり、合計約30万アカウントになりました。クレジットカード情報は含まれていません。実際に不正な取引が行われた可能性があるのは全体の1％未満とされています。",
    "action": "この件はパスワードの漏えいではなく不正ログインです。ニンテンドーアカウントでは二段階認証を設定してください。また、NNIDやニンテンドーアカウントと同じパスワードを他のサービスで使い回していた人は、そのパスワードを変更してください。"
   },
   "en": {}
  },
  "translationStatus": {
   "ja": {
    "summary": "original",
    "action": "original"
   },
   "en": {
    "summary": "pending",
    "action": "pending"
   }
  }
 },
 {
  "id": "2569aea8045d92ff958e0431168a8275c5684f6e9d2af61fa00755f793019f11",
  "eventId": "manual:https://assets.minkabu.jp/news/article_media_content/urn:newsml:tdnet.info:20201116425181/140120201116425181.pdf",
  "title": "カプコン：ランサムウェアによる不正アクセス、個人情報最大約35万件に流出の可能性",
  "organization": "カプコン",
  "organizationReading": "かぷこん",
  "occurredAt": null,
  "publishedAt": "2020-11-16",
  "updatedAt": null,
  "sourceUpdatedAt": null,
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "cve": null,
  "summary": "カプコンは2020年11月16日、ランサムウェアによる不正アクセスを受けたと発表しました。個人情報9件の流出が確認されたほか、お客様相談室の対応情報や採用応募者情報など、最大で約35万件の個人情報に流出の可能性があります。クレジットカード情報は会社が保有しておらず、流出はありません。",
  "action": "パスワードは漏えいの対象として公表されていません。カプコンを名乗り、個人情報や金銭を求める不審なメールや連絡には注意してください。過去にカプコンの相談窓口を利用したり採用に応募したりしたことがある人は、身に覚えのない連絡に特に注意してください。",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "cvss": null,
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください",
  "state": "注意",
  "attackType": "ランサムウェア",
  "damage": "流出を確認した個人情報9件。流出の可能性がある個人情報は最大約35万件（お客様相談室・家庭用ゲームサポート対応情報 約13万4千件、採用応募者情報 約12万5千件、株主名簿情報 約4万件、退職者・家族情報 約2万8千件、北米Capcom Store会員情報 約1万4千件など。このほかに人事情報 約1万4千人）。クレジットカード情報は含まれていない",
  "responseStatus": "公式情報の対処案内を確認",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "sources": [
   {
    "url": "https://assets.minkabu.jp/news/article_media_content/urn:newsml:tdnet.info:20201116425181/140120201116425181.pdf",
    "name": "カプコン適時開示資料（2020年11月16日）",
    "checkedAt": "2026-11-23"
   }
  ],
  "translations": {
   "ja": {
    "summary": "カプコンは2020年11月16日、ランサムウェアによる不正アクセスを受けたと発表しました。個人情報9件の流出が確認されたほか、お客様相談室の対応情報や採用応募者情報など、最大で約35万件の個人情報に流出の可能性があります。クレジットカード情報は会社が保有しておらず、流出はありません。",
    "action": "パスワードは漏えいの対象として公表されていません。カプコンを名乗り、個人情報や金銭を求める不審なメールや連絡には注意してください。過去にカプコンの相談窓口を利用したり採用に応募したりしたことがある人は、身に覚えのない連絡に特に注意してください。"
   },
   "en": {}
  },
  "translationStatus": {
   "ja": {
    "summary": "original",
    "action": "original"
   },
   "en": {
    "summary": "pending",
    "action": "pending"
   }
  }
 },
 {
  "id": "0e65e94ef18b80fd8549386f93d977deebc127446462f0462249534ce27f50f7",
  "eventId": "manual:https://about.paypay.ne.jp/pr/20210412/01/",
  "title": "PayPay：加盟店情報最大約2,000万件が閲覧された可能性（続報で実際にアクセスされた可能性は2,101件と判明）",
  "organization": "PayPay",
  "organizationReading": "ぺいぺい",
  "occurredAt": null,
  "publishedAt": "2020-12-07",
  "updatedAt": null,
  "sourceUpdatedAt": null,
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "cve": null,
  "summary": "PayPayは2020年12月7日、サーバーのアクセス権限の設定不備により、加盟店に関する情報が外部から見られる状態になっていたと発表しました。当初は最大で20,076,016件が閲覧された可能性とされましたが、2021年4月12日の続報で、実際にアクセスされた可能性のあるデータは2,101件だったと分かりました。一般の利用者の個人情報は対象に含まれていません。",
  "action": "一般の利用者の情報は対象ではないため、利用者が行う対応はありません。加盟店の方は、PayPayを名乗る不審な連絡に注意してください。",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "cvss": null,
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください",
  "state": "注意",
  "attackType": "個人情報漏えい",
  "damage": "加盟店の店名、住所、連絡先、代表者名、代表者生年月日、契約日、売上振込先、営業対応履歴、従業員・パートナー企業の情報など。閲覧された可能性は当初最大20,076,016件とされたが、続報で実際にアクセスされた可能性のあるデータは2,101件と判明。一般ユーザーの個人情報は含まれていない",
  "responseStatus": "公式情報の対処案内を確認",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "sources": [
   {
    "url": "https://about.paypay.ne.jp/pr/20210412/01/",
    "name": "PayPay公式プレスリリース（2021年4月12日、調査結果）",
    "checkedAt": "2026-11-23"
   }
  ],
  "translations": {
   "ja": {
    "summary": "PayPayは2020年12月7日、サーバーのアクセス権限の設定不備により、加盟店に関する情報が外部から見られる状態になっていたと発表しました。当初は最大で20,076,016件が閲覧された可能性とされましたが、2021年4月12日の続報で、実際にアクセスされた可能性のあるデータは2,101件だったと分かりました。一般の利用者の個人情報は対象に含まれていません。",
    "action": "一般の利用者の情報は対象ではないため、利用者が行う対応はありません。加盟店の方は、PayPayを名乗る不審な連絡に注意してください。"
   },
   "en": {}
  },
  "translationStatus": {
   "ja": {
    "summary": "original",
    "action": "original"
   },
   "en": {
    "summary": "pending",
    "action": "pending"
   }
  }
 },
 {
  "id": "5ca33c9c1415acf318f10d0e8e6ee03296c3e3e9ec86513f76a72e63bb5e0752",
  "eventId": "manual:https://about.mercari.com/en/press/news/articles/20210521_incident_report/",
  "title": "メルカリ：外部ツールへの不正アクセスで口座情報など27,889件の流出を確認",
  "organization": "メルカリ",
  "organizationReading": "めるかり",
  "occurredAt": null,
  "publishedAt": "2021-05-21",
  "updatedAt": null,
  "sourceUpdatedAt": null,
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "cve": null,
  "summary": "メルカリは2021年5月21日、利用していた外部ツール『Codecov』への不正アクセスが原因で、情報が流出したと発表しました。流出が確認されたのは合計27,889件で、売上金の振込先の口座情報17,085件が含まれます。",
  "action": "パスワードは漏えいの対象として公表されていません。口座情報を登録していた人は、口座の入出金に身に覚えのない動きがないか確認してください。メルカリを名乗る不審なメールやSMSのリンクは開かないでください。",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "cvss": null,
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください",
  "state": "注意",
  "attackType": "個人情報漏えい",
  "damage": "合計27,889件。売上金の振込に関する口座情報（銀行コード、支店コード、口座番号、口座名義人、振込金額）17,085件、カスタマーサービス対応情報（氏名、住所、メールアドレス、電話番号、問い合わせ内容）217件、イベント参加者情報6件、メルペイ加盟店・取引先情報7,966件、従業員情報2,615件。あわせてソースコードの一部も流出",
  "responseStatus": "公式情報の対処案内を確認",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "sources": [
   {
    "url": "https://about.mercari.com/en/press/news/articles/20210521_incident_report/",
    "name": "メルカリ公式プレスリリース（2021年5月21日）",
    "checkedAt": "2026-11-23"
   }
  ],
  "translations": {
   "ja": {
    "summary": "メルカリは2021年5月21日、利用していた外部ツール『Codecov』への不正アクセスが原因で、情報が流出したと発表しました。流出が確認されたのは合計27,889件で、売上金の振込先の口座情報17,085件が含まれます。",
    "action": "パスワードは漏えいの対象として公表されていません。口座情報を登録していた人は、口座の入出金に身に覚えのない動きがないか確認してください。メルカリを名乗る不審なメールやSMSのリンクは開かないでください。"
   },
   "en": {}
  },
  "translationStatus": {
   "ja": {
    "summary": "original",
    "action": "original"
   },
   "en": {
    "summary": "pending",
    "action": "pending"
   }
  }
 },
 {
  "id": "c69009983daea0578760608c41ce647461e3e37befdd2120bb8167cdd90d6e8b",
  "eventId": "manual:https://www.aflac.co.jp/news_pdf/2023011001.pdf",
  "title": "アフラック生命保険：委託先への不正アクセスで契約者1,323,468人分の流出を確認",
  "organization": "アフラック生命保険",
  "organizationReading": "あふらっくせいめいほけん",
  "occurredAt": null,
  "publishedAt": "2023-01-10",
  "updatedAt": null,
  "sourceUpdatedAt": null,
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "cve": null,
  "summary": "アフラック生命保険は2023年1月10日、業務委託先の業者のサーバーが不正アクセスを受け、『新がん保険』『スーパーがん保険』などの契約者1,323,468人分の情報が流出したと発表しました。情報が漏えいサイトに載っていたことも確認されています。会社は、流出した項目だけでは個人を特定できないと説明しています。",
  "action": "パスワードは漏えいの対象ではありません。アフラックを名乗り、保険の見直しや手続きを理由に個人情報や口座情報を聞き出そうとする電話やメールには注意してください。不審な連絡は、公式の窓口に自分から連絡して確認してください。",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "cvss": null,
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください",
  "state": "注意",
  "attackType": "個人情報漏えい",
  "damage": "『新がん保険』『スーパーがん保険』『スーパーがん保険Vタイプ』の契約者1,323,468人分（データ件数延べ3,158,199件）。姓のみ（漢字、カナ）、年齢、性別、証券番号、加入保険種類番号、保障額、保険料",
  "responseStatus": "公式情報の対処案内を確認",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "sources": [
   {
    "url": "https://www.aflac.co.jp/news_pdf/2023011001.pdf",
    "name": "アフラック生命保険 公式発表（2023年1月10日）",
    "checkedAt": "2026-11-23"
   }
  ],
  "translations": {
   "ja": {
    "summary": "アフラック生命保険は2023年1月10日、業務委託先の業者のサーバーが不正アクセスを受け、『新がん保険』『スーパーがん保険』などの契約者1,323,468人分の情報が流出したと発表しました。情報が漏えいサイトに載っていたことも確認されています。会社は、流出した項目だけでは個人を特定できないと説明しています。",
    "action": "パスワードは漏えいの対象ではありません。アフラックを名乗り、保険の見直しや手続きを理由に個人情報や口座情報を聞き出そうとする電話やメールには注意してください。不審な連絡は、公式の窓口に自分から連絡して確認してください。"
   },
   "en": {}
  },
  "translationStatus": {
   "ja": {
    "summary": "original",
    "action": "original"
   },
   "en": {
    "summary": "pending",
    "action": "pending"
   }
  }
 },
 {
  "id": "aeda37f6e6036a3695318be19ac28dee327982d9188731df1ebf7becf823ff11",
  "eventId": "manual:https://www.ntt-west.co.jp/news/2310/231017a.html",
  "title": "NTT西日本グループ：元派遣社員による持ち出しで委託元69団体・約928万件の流出を確認",
  "organization": "NTT西日本グループ",
  "organizationReading": "えぬてぃーてぃーにしにっぽんぐるーぷ",
  "occurredAt": null,
  "publishedAt": "2023-10-17",
  "updatedAt": null,
  "sourceUpdatedAt": null,
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "cve": null,
  "summary": "NTT西日本グループは2023年10月17日、コールセンター業務の運用保守をしていた元派遣社員が、顧客情報を持ち出していたと発表しました。2024年2月29日のグループ報告では、委託元69団体分・約928万件の持ち出しが確認され、一部は名簿業者へ流れていたことが分かりました。持ち出しは約10年間続いていたとされています。決済に関する情報やパスワードは含まれていません。",
  "action": "パスワードは漏えいの対象ではありません。流出した氏名や電話番号を使った、NTTや委託元の企業を名乗る不審な電話や訪問、メールに注意してください。個人情報や契約内容を聞き出そうとする連絡には、その場で答えず公式の窓口で確認してください。",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "cvss": null,
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください",
  "state": "注意",
  "attackType": "個人情報漏えい",
  "damage": "コールセンター業務の委託元69団体分のお客様情報 約928万件（うちNTT西日本自身のお客様情報は約120万件）。氏名、住所、電話番号、生年月日、メールアドレス、サービス種別・回線ID等（委託元により異なる）。決済関連情報やパスワードは含まれていない",
  "responseStatus": "公式情報の対処案内を確認",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "sources": [
   {
    "url": "https://www.ntt-west.co.jp/news/2310/231017a.html",
    "name": "NTT西日本 公式発表（2023年10月17日）",
    "checkedAt": "2026-11-23"
   },
   {
    "url": "https://www.ntt-west.co.jp/news/2402/pdf/240229a_1.pdf?v=20261114080150",
    "name": "NTT西日本グループ報告（2024年2月29日）",
    "checkedAt": "2026-11-23"
   }
  ],
  "translations": {
   "ja": {
    "summary": "NTT西日本グループは2023年10月17日、コールセンター業務の運用保守をしていた元派遣社員が、顧客情報を持ち出していたと発表しました。2024年2月29日のグループ報告では、委託元69団体分・約928万件の持ち出しが確認され、一部は名簿業者へ流れていたことが分かりました。持ち出しは約10年間続いていたとされています。決済に関する情報やパスワードは含まれていません。",
    "action": "パスワードは漏えいの対象ではありません。流出した氏名や電話番号を使った、NTTや委託元の企業を名乗る不審な電話や訪問、メールに注意してください。個人情報や契約内容を聞き出そうとする連絡には、その場で答えず公式の窓口で確認してください。"
   },
   "en": {}
  },
  "translationStatus": {
   "ja": {
    "summary": "original",
    "action": "original"
   },
   "en": {
    "summary": "pending",
    "action": "pending"
   }
  }
 },
 {
  "id": "5ee476fcb7a0d3271e83ea52792654e7638883fda0f9becae3a8ded3f9bd5f89",
  "eventId": "manual:https://www.lycorp.co.jp/ja/news/announcements/007712/",
  "title": "LINEヤフー：不正アクセスで個人データ合計519,506件の漏えい（可能性を含む）",
  "organization": "LINEヤフー",
  "organizationReading": "らいんやふー",
  "occurredAt": null,
  "publishedAt": "2023-11-27",
  "updatedAt": null,
  "sourceUpdatedAt": null,
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "cve": null,
  "summary": "LINEヤフーは2023年11月27日、関係会社の委託先のパソコンがウイルスに感染したことをきっかけに、不正アクセスを受けたと発表しました。当初は合計約44万件（可能性を含む）とされましたが、2024年2月14日の最終調査結果では合計519,506件になりました。LINEアプリのトーク内容や、口座情報、クレジットカード情報は含まれていません。",
  "action": "パスワードは漏えいの対象として公表されていません。LINEヤフーやLINEを名乗る不審なメールやメッセージのリンクは開かず、個人情報を入力しないでください。",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "cvss": null,
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください",
  "state": "注意",
  "attackType": "個人情報漏えい",
  "damage": "合計519,506件（ユーザーに関する個人データ302,980件、取引先等に関する個人データ86,211件、従業者等に関する個人データ130,315件）。LINEユーザー内部識別子に紐づくサービス利用履歴など（うち通信の秘密に該当する情報22,239件）、取引先のメールアドレス等、従業者の氏名・社員番号・メールアドレス等。口座情報、クレジットカード情報、トーク内容は含まれていない",
  "responseStatus": "公式情報の対処案内を確認",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "sources": [
   {
    "url": "https://www.lycorp.co.jp/ja/news/announcements/007712/",
    "name": "LINEヤフー 公式発表",
    "checkedAt": "2026-11-23"
   }
  ],
  "translations": {
   "ja": {
    "summary": "LINEヤフーは2023年11月27日、関係会社の委託先のパソコンがウイルスに感染したことをきっかけに、不正アクセスを受けたと発表しました。当初は合計約44万件（可能性を含む）とされましたが、2024年2月14日の最終調査結果では合計519,506件になりました。LINEアプリのトーク内容や、口座情報、クレジットカード情報は含まれていません。",
    "action": "パスワードは漏えいの対象として公表されていません。LINEヤフーやLINEを名乗る不審なメールやメッセージのリンクは開かず、個人情報を入力しないでください。"
   },
   "en": {}
  },
  "translationStatus": {
   "ja": {
    "summary": "original",
    "action": "original"
   },
   "en": {
    "summary": "pending",
    "action": "pending"
   }
  }
 },
 {
  "id": "c76932a93288f15a91f3e2f99dfa94dfda0491752c0653aa8ba844ed53225abf",
  "eventId": "manual:https://www.kadokawa.co.jp/topics/12088/",
  "title": "KADOKAWA・ドワンゴ：ランサムウェア攻撃で254,241人の個人情報の外部漏洩を確認",
  "organization": "KADOKAWA・ドワンゴ",
  "organizationReading": "かどかわ・どわんご",
  "occurredAt": null,
  "publishedAt": "2024-08-05",
  "updatedAt": null,
  "sourceUpdatedAt": null,
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "cve": null,
  "summary": "KADOKAWAとドワンゴは2024年8月5日、ランサムウェア攻撃の調査結果を発表し、合計254,241人の個人情報が外部に漏れたことを確認したと公表しました。対象には、ドワンゴの取引先やクリエイター、角川ドワンゴ学園の生徒・保護者、従業員などの情報が含まれます。ニコニコの利用者のアカウント情報（メールアドレス、パスワード）とクレジットカード情報の漏洩は確認されていません。",
  "action": "ニコニコのパスワードやクレジットカード情報は漏えいの対象ではありません。口座情報が対象に含まれる人は、口座の動きに身に覚えのないものがないか確認してください。KADOKAWAやドワンゴを名乗る不審な連絡にも注意してください。",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "cvss": null,
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください",
  "state": "注意",
  "attackType": "ランサムウェア",
  "damage": "合計254,241人。ドワンゴの取引先・クリエイター等の氏名、生年月日、住所、電話番号、メールアドレス、口座情報など。角川ドワンゴ学園（N中等部・N高・S高）の在校生・卒業生・保護者等の氏名、生年月日、住所、電話番号、メールアドレス、学歴・学生情報など。従業員・元従業員・面接者の情報。ニコニコユーザーのアカウント情報とクレジットカード情報の漏洩は確認されていない",
  "responseStatus": "公式情報の対処案内を確認",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "sources": [
   {
    "url": "https://www.kadokawa.co.jp/topics/12088/",
    "name": "KADOKAWA 公式発表（2024年8月5日）",
    "checkedAt": "2026-11-23"
   }
  ],
  "translations": {
   "ja": {
    "summary": "KADOKAWAとドワンゴは2024年8月5日、ランサムウェア攻撃の調査結果を発表し、合計254,241人の個人情報が外部に漏れたことを確認したと公表しました。対象には、ドワンゴの取引先やクリエイター、角川ドワンゴ学園の生徒・保護者、従業員などの情報が含まれます。ニコニコの利用者のアカウント情報（メールアドレス、パスワード）とクレジットカード情報の漏洩は確認されていません。",
    "action": "ニコニコのパスワードやクレジットカード情報は漏えいの対象ではありません。口座情報が対象に含まれる人は、口座の動きに身に覚えのないものがないか確認してください。KADOKAWAやドワンゴを名乗る不審な連絡にも注意してください。"
   },
   "en": {}
  },
  "translationStatus": {
   "ja": {
    "summary": "original",
    "action": "original"
   },
   "en": {
    "summary": "pending",
    "action": "pending"
   }
  }
 },
 {
  "id": "784dd48d198f300458ac76c777b92f299ccd2901a6b0161e14f3383c03b97665",
  "eventId": "manual:https://blog.us.playstation.com/2011/04/26/update-on-playstation-network-and-qriocity/",
  "title": "ソニー：PlayStation Network全アカウント（約7,700万）の個人情報が不正に取得される",
  "organization": "ソニー（PlayStation Network／Qriocity）",
  "organizationReading": "そにー",
  "occurredAt": null,
  "publishedAt": "2011-04-26",
  "updatedAt": null,
  "sourceUpdatedAt": null,
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "cve": null,
  "summary": "ソニーは2011年4月26日、PlayStation NetworkとQriocityへの不正侵入で、利用者の個人情報が不正に取得されたと発表しました。対象は全世界の登録アカウントで、約7,700万アカウントの情報が取られたと説明されています。クレジットカード情報については、取得された証拠はないものの、可能性は否定できないとされました。日本の利用者も対象に含まれます。",
  "action": "PlayStation Networkのパスワードが対象に含まれます。今も当時と同じパスワードをPlayStationや他のサービスで使い続けている人は、変更してください。ソニーを名乗る不審なメールにも注意してください。",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "cvss": null,
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください",
  "state": "注意",
  "attackType": "個人情報漏えい",
  "damage": "全登録アカウント（約7,700万）。氏名、住所（市区町村・都道府県・郵便番号）、国、メールアドレス、生年月日、PlayStation Network／Qriocityのパスワードとログイン、ハンドル／PSNオンラインID。購入履歴、請求先住所、パスワードのセキュリティ質問への回答も取得された可能性。クレジットカード番号（セキュリティコードを除く）と有効期限は、取得された証拠はないが可能性は否定できないとされた",
  "responseStatus": "公式情報の対処案内を確認",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "sources": [
   {
    "url": "https://blog.us.playstation.com/2011/04/26/update-on-playstation-network-and-qriocity/",
    "name": "PlayStation.Blog 公式発表（2011年4月26日）",
    "checkedAt": "2026-11-23"
   }
  ],
  "translations": {
   "ja": {
    "summary": "ソニーは2011年4月26日、PlayStation NetworkとQriocityへの不正侵入で、利用者の個人情報が不正に取得されたと発表しました。対象は全世界の登録アカウントで、約7,700万アカウントの情報が取られたと説明されています。クレジットカード情報については、取得された証拠はないものの、可能性は否定できないとされました。日本の利用者も対象に含まれます。",
    "action": "PlayStation Networkのパスワードが対象に含まれます。今も当時と同じパスワードをPlayStationや他のサービスで使い続けている人は、変更してください。ソニーを名乗る不審なメールにも注意してください。"
   },
   "en": {}
  },
  "translationStatus": {
   "ja": {
    "summary": "original",
    "action": "original"
   },
   "en": {
    "summary": "pending",
    "action": "pending"
   }
  }
 },
 {
  "id": "7ab5ca5b34dfe45e774a3cc5cca6d7cfc5a8dd766e442e8ad068bb3fb86b92e1",
  "eventId": "manual:https://www.sec.gov/Archives/edgar/data/732712/000073271217000003/a2017_10x3xoathxexhibitx991.htm",
  "title": "米Yahoo：2013年のデータ窃盗で全30億アカウントが影響（2014年分は少なくとも5億アカウント）",
  "organization": "Yahoo（米Yahoo）",
  "organizationReading": "やふー",
  "occurredAt": null,
  "publishedAt": "2016-12-14",
  "updatedAt": null,
  "sourceUpdatedAt": null,
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "cve": null,
  "summary": "米Yahooは、2013年8月に起きたデータ窃盗について2016年12月に公表し、当初は10億件超のアカウントが影響を受けたと発表しました。その後の調査で、2017年10月には、2013年当時に存在した全30億アカウントが影響を受けたと確定しました。また、2014年後半の別の侵入では、少なくとも5億アカウントの情報が対象になりました。対象は米Yahooのアカウントで、日本のYahoo! JAPANとは別のサービスです。",
  "action": "米Yahooのパスワード（ハッシュ化されたもの）が対象に含まれます。米Yahoo（Yahoo Mailなど）を当時使っていて、今も同じパスワードを使い続けている人は、パスワードとセキュリティ質問の回答を変更してください。同じパスワードを他のサービスで使い回している場合も、あわせて変更してください。",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "cvss": null,
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください",
  "state": "注意",
  "attackType": "個人情報漏えい",
  "damage": "2013年分は全30億アカウント（2013年当時）。2014年分は少なくとも5億アカウント。氏名、メールアドレス、電話番号、生年月日、ハッシュ化されたパスワード（MD5）、場合により暗号化済みまたは未暗号化のセキュリティ質問と回答。そのまま読める形のパスワード、支払いカード情報、銀行口座情報は盗まれていないとされた",
  "responseStatus": "公式情報の対処案内を確認",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "sources": [
   {
    "url": "https://www.sec.gov/Archives/edgar/data/732712/000073271217000003/a2017_10x3xoathxexhibitx991.htm",
    "name": "Yahoo公式発表（2017年10月3日、SEC提出資料）",
    "checkedAt": "2026-11-23"
   }
  ],
  "translations": {
   "ja": {
    "summary": "米Yahooは、2013年8月に起きたデータ窃盗について2016年12月に公表し、当初は10億件超のアカウントが影響を受けたと発表しました。その後の調査で、2017年10月には、2013年当時に存在した全30億アカウントが影響を受けたと確定しました。また、2014年後半の別の侵入では、少なくとも5億アカウントの情報が対象になりました。対象は米Yahooのアカウントで、日本のYahoo! JAPANとは別のサービスです。",
    "action": "米Yahooのパスワード（ハッシュ化されたもの）が対象に含まれます。米Yahoo（Yahoo Mailなど）を当時使っていて、今も同じパスワードを使い続けている人は、パスワードとセキュリティ質問の回答を変更してください。同じパスワードを他のサービスで使い回している場合も、あわせて変更してください。"
   },
   "en": {}
  },
  "translationStatus": {
   "ja": {
    "summary": "original",
    "action": "original"
   },
   "en": {
    "summary": "pending",
    "action": "pending"
   }
  }
 },
 {
  "id": "c354f846b982398159dfd8ebe858a3f5c49723ea6290d8f01e36a43a48cf9b96",
  "eventId": "manual:https://blog.adobe.com/en/publish/2013/10/03/important-customer-security-announcement",
  "title": "Adobe：顧客情報約290万人分の持ち出しを確認、暗号化パスワードにもアクセス",
  "organization": "Adobe",
  "organizationReading": "あどび",
  "occurredAt": null,
  "publishedAt": "2013-10-03",
  "updatedAt": null,
  "sourceUpdatedAt": null,
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "cve": null,
  "summary": "Adobeは2013年10月3日、約290万人の顧客に関する情報がシステムから持ち出されたと発表しました。あわせて、顧客IDと暗号化されたパスワードへのアクセスがあったことも公表しています。なお、その後の報道では、実際には約3,800万人のアクティブユーザーの認証情報が含まれていたとAdobe広報が明らかにしたとされていますが、公式ブログでの数字の訂正発表は確認できていません。",
  "action": "Adobe IDの暗号化パスワードが対象に含まれます。当時から同じパスワードをAdobeや他のサービスで使い続けている人は、変更してください。対象となった人は、クレジットカードの利用明細に身に覚えのない請求がないか確認してください。",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "cvss": null,
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください",
  "state": "注意",
  "attackType": "個人情報漏えい",
  "damage": "約290万人分の顧客情報（公式発表）。顧客名、暗号化されたクレジットカード／デビットカード番号、有効期限、注文に関する情報、Adobe ID、暗号化パスワード。復号されたカード番号が持ち出されたとは考えていないとされた",
  "responseStatus": "公式情報の対処案内を確認",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "sources": [
   {
    "url": "https://blog.adobe.com/en/publish/2013/10/03/important-customer-security-announcement",
    "name": "Adobe公式ブログ（2013年10月3日）",
    "checkedAt": "2026-11-23"
   }
  ],
  "translations": {
   "ja": {
    "summary": "Adobeは2013年10月3日、約290万人の顧客に関する情報がシステムから持ち出されたと発表しました。あわせて、顧客IDと暗号化されたパスワードへのアクセスがあったことも公表しています。なお、その後の報道では、実際には約3,800万人のアクティブユーザーの認証情報が含まれていたとAdobe広報が明らかにしたとされていますが、公式ブログでの数字の訂正発表は確認できていません。",
    "action": "Adobe IDの暗号化パスワードが対象に含まれます。当時から同じパスワードをAdobeや他のサービスで使い続けている人は、変更してください。対象となった人は、クレジットカードの利用明細に身に覚えのない請求がないか確認してください。"
   },
   "en": {}
  },
  "translationStatus": {
   "ja": {
    "summary": "original",
    "action": "original"
   },
   "en": {
    "summary": "pending",
    "action": "pending"
   }
  }
 },
 {
  "id": "6179ce0c13b9ded6bc03001032035440506d5924b7a7d8092641f176ac53957f",
  "eventId": "manual:https://www.sec.gov/Archives/edgar/data/1065088/000106508814000097/exhibit991-521pressrelease.htm",
  "title": "eBay：ユーザーデータベースへの不正アクセス、全ユーザーにパスワード変更を要請",
  "organization": "eBay",
  "organizationReading": "いーべい",
  "occurredAt": null,
  "publishedAt": "2014-05-21",
  "updatedAt": null,
  "sourceUpdatedAt": null,
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "cve": null,
  "summary": "eBayは2014年5月21日、利用者のデータベースが不正アクセスを受けたと発表し、全ユーザーにパスワードの変更を求めました。対象者数は公式発表では示されていません。金融情報は含まれておらず、PayPalの情報への不正アクセスの証拠もないと説明されています。ユーザーアカウントの不正利用の証拠もないとされました。",
  "action": "eBayの暗号化パスワードが対象に含まれます。当時から同じパスワードをeBayで使い続けている人は、変更してください。同じパスワードを他のサービスで使い回している場合も、あわせて変更してください。",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "cvss": null,
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください",
  "state": "注意",
  "attackType": "個人情報漏えい",
  "damage": "氏名、暗号化パスワード、メールアドレス、住所、電話番号、生年月日。金融情報は含まれず、PayPal情報への不正アクセスの証拠もないとされた（対象者数は公式発表で明示されていない）",
  "responseStatus": "公式情報の対処案内を確認",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "sources": [
   {
    "url": "https://www.sec.gov/Archives/edgar/data/1065088/000106508814000097/exhibit991-521pressrelease.htm",
    "name": "eBay公式プレスリリース（2014年5月21日、SEC提出資料）",
    "checkedAt": "2026-11-23"
   }
  ],
  "translations": {
   "ja": {
    "summary": "eBayは2014年5月21日、利用者のデータベースが不正アクセスを受けたと発表し、全ユーザーにパスワードの変更を求めました。対象者数は公式発表では示されていません。金融情報は含まれておらず、PayPalの情報への不正アクセスの証拠もないと説明されています。ユーザーアカウントの不正利用の証拠もないとされました。",
    "action": "eBayの暗号化パスワードが対象に含まれます。当時から同じパスワードをeBayで使い続けている人は、変更してください。同じパスワードを他のサービスで使い回している場合も、あわせて変更してください。"
   },
   "en": {}
  },
  "translationStatus": {
   "ja": {
    "summary": "original",
    "action": "original"
   },
   "en": {
    "summary": "pending",
    "action": "pending"
   }
  }
 },
 {
  "id": "2df0a592bf768b7b7e2b6a6d60bf106f32a69e317e962013bb00eb730b06764e",
  "eventId": "manual:https://blog.dropbox.com/topics/company/resetting-passwords-to-keep-your-files-safe",
  "title": "Dropbox：2012年の認証情報リスト（6,800万件）の実在を公式が認める",
  "organization": "Dropbox",
  "organizationReading": "どろっぷぼっくす",
  "occurredAt": null,
  "publishedAt": "2016-08-25",
  "updatedAt": null,
  "sourceUpdatedAt": null,
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "cve": null,
  "summary": "Dropboxは2016年8月、2012年の事案に関連する『6,800万件のDropbox認証情報』のリストが出回っていることについて、メールアドレスとハッシュ化されたパスワードのリストは本物であることを認めました。あわせて、2012年半ば以前に登録し、それ以降パスワードを変えていない利用者には、パスワードの強制リセットを行ったとしています。Dropboxアカウントへの不正アクセスの兆候はないと説明されています。",
  "action": "Dropboxのパスワード（ハッシュ化されたもの）が対象に含まれます。2012年以前から同じパスワードを使い続けている人は、Dropboxのパスワードを変更し、二段階認証を設定してください。同じパスワードを他のサービスで使い回すこともやめてください。",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "cvss": null,
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください",
  "state": "注意",
  "attackType": "個人情報漏えい",
  "damage": "2012年のものとされる認証情報6,800万件。メールアドレス、ハッシュ化（bcryptおよびSHA1）・ソルト付きパスワード",
  "responseStatus": "公式情報の対処案内を確認",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "sources": [
   {
    "url": "https://blog.dropbox.com/topics/company/resetting-passwords-to-keep-your-files-safe",
    "name": "Dropbox公式ブログ（2016年8月25日、8月31日更新）",
    "checkedAt": "2026-11-23"
   }
  ],
  "translations": {
   "ja": {
    "summary": "Dropboxは2016年8月、2012年の事案に関連する『6,800万件のDropbox認証情報』のリストが出回っていることについて、メールアドレスとハッシュ化されたパスワードのリストは本物であることを認めました。あわせて、2012年半ば以前に登録し、それ以降パスワードを変えていない利用者には、パスワードの強制リセットを行ったとしています。Dropboxアカウントへの不正アクセスの兆候はないと説明されています。",
    "action": "Dropboxのパスワード（ハッシュ化されたもの）が対象に含まれます。2012年以前から同じパスワードを使い続けている人は、Dropboxのパスワードを変更し、二段階認証を設定してください。同じパスワードを他のサービスで使い回すこともやめてください。"
   },
   "en": {}
  },
  "translationStatus": {
   "ja": {
    "summary": "original",
    "action": "original"
   },
   "en": {
    "summary": "pending",
    "action": "pending"
   }
  }
 },
 {
  "id": "8676d1aa1818c36ceb86084bf1d30cb6441e1deb15b3e03b4ffe138fc22dde97",
  "eventId": "manual:https://help.uber.com/en/riders/article/information-about-2016-data-security-incident?nodeId=411afbed-a2e1-4c2d-8d76-48e37bcf7bf9",
  "title": "Uber：世界約5,700万人分の個人情報がダウンロードされていた（2016年の事案を2017年に公表）",
  "organization": "Uber",
  "organizationReading": "うーばー",
  "occurredAt": null,
  "publishedAt": "2017-11-21",
  "updatedAt": null,
  "sourceUpdatedAt": null,
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "cve": null,
  "summary": "Uberは2017年11月21日、2016年10月に起きた情報漏えいを公表しました。世界で約5,700万人の利用者（乗客とドライバー）の氏名やメールアドレスなどがダウンロードされていたことが分かりました。会社が約1年間公表せず、攻撃者に10万ドルを支払ってデータを削除させていたことも、あわせて認めています。当時、日本でのUberの配車サービスは限定的で、日本の利用者が対象に含まれたかは公式発表で示されていません。",
  "action": "パスワードは漏えいの対象ではありません。海外でUberを使ったことがある人は、Uberを名乗る不審なメールや電話に注意してください。",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "cvss": null,
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください",
  "state": "注意",
  "attackType": "個人情報漏えい",
  "damage": "世界で約5,700万人の利用者・ドライバーの氏名、メールアドレス、携帯電話番号。米国のドライバー約60万人については氏名と運転免許証番号。移動履歴、クレジットカード番号、銀行口座番号、社会保障番号、生年月日がダウンロードされた兆候はないとされた",
  "responseStatus": "公式情報の対処案内を確認",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "sources": [
   {
    "url": "https://help.uber.com/en/riders/article/information-about-2016-data-security-incident?nodeId=411afbed-a2e1-4c2d-8d76-48e37bcf7bf9",
    "name": "Uber公式ヘルプページ（2016年データセキュリティ事案について）",
    "checkedAt": "2026-11-23"
   }
  ],
  "translations": {
   "ja": {
    "summary": "Uberは2017年11月21日、2016年10月に起きた情報漏えいを公表しました。世界で約5,700万人の利用者（乗客とドライバー）の氏名やメールアドレスなどがダウンロードされていたことが分かりました。会社が約1年間公表せず、攻撃者に10万ドルを支払ってデータを削除させていたことも、あわせて認めています。当時、日本でのUberの配車サービスは限定的で、日本の利用者が対象に含まれたかは公式発表で示されていません。",
    "action": "パスワードは漏えいの対象ではありません。海外でUberを使ったことがある人は、Uberを名乗る不審なメールや電話に注意してください。"
   },
   "en": {}
  },
  "translationStatus": {
   "ja": {
    "summary": "original",
    "action": "original"
   },
   "en": {
    "summary": "pending",
    "action": "pending"
   }
  }
 },
 {
  "id": "b7541f43330e96fee47e80e5304199fbc8ca0790cadaff62913ab02c3bda61b1",
  "eventId": "manual:https://www.sec.gov/Archives/edgar/data/1048286/000162828018014745/a2018ex99.htm",
  "title": "Marriott：Starwood予約データベースへの不正アクセス、レコード上限約3億8,300万件",
  "organization": "Marriott（Starwood）",
  "organizationReading": "まりおっと",
  "occurredAt": null,
  "publishedAt": "2018-11-30",
  "updatedAt": null,
  "sourceUpdatedAt": null,
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "cve": null,
  "summary": "Marriottは2018年11月30日、Starwood系列ホテルの予約データベースに不正アクセスがあったと発表しました。当初は最大約5億人のゲスト分とされましたが、2019年1月4日の続報で、対象レコードの上限は約3億8,300万件に修正されました（重複を含む数で、実際のゲスト数はこれより少ないと説明されています）。Starwoodのネットワークには2014年から不正アクセスがあったとされています。シェラトンやウェスティンなど、日本のホテルの宿泊客の情報も対象に含まれ得ます。",
  "action": "パスワードは漏えいの対象として公表されていません。2018年以前にStarwood系列ホテルに泊まったことがある人は、Marriottを名乗る不審な連絡に注意し、支払いに使ったカードの明細に身に覚えのない請求がないか確認してください。",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "cvss": null,
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください",
  "state": "注意",
  "attackType": "個人情報漏えい",
  "damage": "対象レコード上限約3億8,300万件（重複を含む）。約3億2,700万人分については、氏名、住所、電話番号、メールアドレス、パスポート番号、SPGアカウント情報、生年月日、性別、到着・出発情報、予約日、連絡先の希望などの組み合わせ。平文のパスポート番号 約525万件、暗号化された支払いカード 約860万件",
  "responseStatus": "公式情報の対処案内を確認",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "sources": [
   {
    "url": "https://www.sec.gov/Archives/edgar/data/1048286/000162828018014745/a2018ex99.htm",
    "name": "Marriott公式発表（2018年11月30日、SEC提出資料）",
    "checkedAt": "2026-11-23"
   },
   {
    "url": "https://www.sec.gov/Archives/edgar/data/1048286/000162828019000090/mar201901ex99.htm",
    "name": "Marriott公式続報（2019年1月4日、SEC提出資料）",
    "checkedAt": "2026-11-23"
   }
  ],
  "translations": {
   "ja": {
    "summary": "Marriottは2018年11月30日、Starwood系列ホテルの予約データベースに不正アクセスがあったと発表しました。当初は最大約5億人のゲスト分とされましたが、2019年1月4日の続報で、対象レコードの上限は約3億8,300万件に修正されました（重複を含む数で、実際のゲスト数はこれより少ないと説明されています）。Starwoodのネットワークには2014年から不正アクセスがあったとされています。シェラトンやウェスティンなど、日本のホテルの宿泊客の情報も対象に含まれ得ます。",
    "action": "パスワードは漏えいの対象として公表されていません。2018年以前にStarwood系列ホテルに泊まったことがある人は、Marriottを名乗る不審な連絡に注意し、支払いに使ったカードの明細に身に覚えのない請求がないか確認してください。"
   },
   "en": {}
  },
  "translationStatus": {
   "ja": {
    "summary": "original",
    "action": "original"
   },
   "en": {
    "summary": "pending",
    "action": "pending"
   }
  }
 },
 {
  "id": "fb36b456e4601867c01171e2d33dc86a035914bcd29986cf2f32965667a6cb2e",
  "eventId": "manual:https://about.fb.com/news/2021/04/facts-on-news-reports-about-facebook-data/",
  "title": "Facebook：2019年以前に収集された約5億3,000万人以上のプロフィール情報が流通",
  "organization": "Facebook（Meta）",
  "organizationReading": "ふぇいすぶっく",
  "occurredAt": null,
  "publishedAt": "2021-04-06",
  "updatedAt": null,
  "sourceUpdatedAt": null,
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "cve": null,
  "summary": "Facebookは2021年4月6日、約5億3,000万人以上の利用者の情報が出回っているという報道について、公式ブログで説明しました。情報はシステムへの侵入ではなく、2019年9月より前に、連絡先を取り込む機能を悪用してプロフィールから集められた（スクレイピングされた）ものだとしています。金融情報、健康情報、パスワードは含まれていないと説明されています。日本の利用者分が含まれるかどうかは、公式発表では示されていません。",
  "action": "パスワードは漏えいの対象ではありません。電話番号やメールアドレスが知られている前提で、FacebookやMetaを名乗る不審なメール・SMS・電話のリンクは開かず、個人情報や認証コードを入力しないでください。",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "cvss": null,
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください",
  "state": "注意",
  "attackType": "個人情報漏えい",
  "damage": "約5億3,000万人以上のプロフィールに含まれていた限定的な情報（電話番号、Facebook ID、氏名、所在地、生年月日、メールアドレスなどがデータセットに含まれていたと報じられる）。金融情報、健康情報、パスワードは含まれていないとされた",
  "responseStatus": "公式情報の対処案内を確認",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "sources": [
   {
    "url": "https://about.fb.com/news/2021/04/facts-on-news-reports-about-facebook-data/",
    "name": "Facebook（Meta）公式ブログ（2021年4月6日）",
    "checkedAt": "2026-11-23"
   }
  ],
  "translations": {
   "ja": {
    "summary": "Facebookは2021年4月6日、約5億3,000万人以上の利用者の情報が出回っているという報道について、公式ブログで説明しました。情報はシステムへの侵入ではなく、2019年9月より前に、連絡先を取り込む機能を悪用してプロフィールから集められた（スクレイピングされた）ものだとしています。金融情報、健康情報、パスワードは含まれていないと説明されています。日本の利用者分が含まれるかどうかは、公式発表では示されていません。",
    "action": "パスワードは漏えいの対象ではありません。電話番号やメールアドレスが知られている前提で、FacebookやMetaを名乗る不審なメール・SMS・電話のリンクは開かず、個人情報や認証コードを入力しないでください。"
   },
   "en": {}
  },
  "translationStatus": {
   "ja": {
    "summary": "original",
    "action": "original"
   },
   "en": {
    "summary": "pending",
    "action": "pending"
   }
  }
 },
 {
  "id": "57a96bd5e5fbabdd5cfab137dd6bb70f12407f5a68decfb5f90dc5ec450d6488",
  "eventId": "manual:https://blog.lastpass.com/posts/notice-of-recent-security-incident",
  "title": "LastPass：顧客のパスワード保管庫データのバックアップがコピーされる",
  "organization": "LastPass",
  "organizationReading": "らすとぱす",
  "occurredAt": null,
  "publishedAt": "2022-12-22",
  "updatedAt": null,
  "sourceUpdatedAt": null,
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "cve": null,
  "summary": "LastPassは2022年12月22日、不正アクセスにより、顧客のパスワード保管庫（ボールト）データのバックアップがコピーされたと発表しました。保管庫の中身のうち、WebサイトのURLは暗号化されていませんが、ユーザー名やパスワードなどは各利用者のマスターパスワードで暗号化されており、マスターパスワード自体はLastPassに保存されていないと説明されています。影響を受けた顧客の数は公式には公表されていません。",
  "action": "保管庫のデータが対象に含まれます。マスターパスワードが短い、または他のサービスと使い回していた人は、マスターパスワードを変更してください。あわせて、銀行やメールなど大切なサービスのパスワードは、保管庫の中で個別に変更することを検討してください。二段階認証も設定してください。",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "cvss": null,
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください",
  "state": "注意",
  "attackType": "個人情報漏えい",
  "damage": "基本的な顧客アカウント情報と関連メタデータ（会社名、エンドユーザー名、請求先住所、メールアドレス、電話番号、IPアドレス）。あわせて顧客ボールトデータのバックアップ（暗号化されていないWebサイトURLと、完全に暗号化されたユーザー名・パスワード、セキュアメモ、フォーム入力データ）",
  "responseStatus": "公式情報の対処案内を確認",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "sources": [
   {
    "url": "http://blog.lastpass.com/posts/notice-of-recent-security-incident",
    "name": "LastPass公式ブログ（2022年12月22日更新）",
    "checkedAt": "2026-11-23"
   }
  ],
  "translations": {
   "ja": {
    "summary": "LastPassは2022年12月22日、不正アクセスにより、顧客のパスワード保管庫（ボールト）データのバックアップがコピーされたと発表しました。保管庫の中身のうち、WebサイトのURLは暗号化されていませんが、ユーザー名やパスワードなどは各利用者のマスターパスワードで暗号化されており、マスターパスワード自体はLastPassに保存されていないと説明されています。影響を受けた顧客の数は公式には公表されていません。",
    "action": "保管庫のデータが対象に含まれます。マスターパスワードが短い、または他のサービスと使い回していた人は、マスターパスワードを変更してください。あわせて、銀行やメールなど大切なサービスのパスワードは、保管庫の中で個別に変更することを検討してください。二段階認証も設定してください。"
   },
   "en": {}
  },
  "translationStatus": {
   "ja": {
    "summary": "original",
    "action": "original"
   },
   "en": {
    "summary": "pending",
    "action": "pending"
   }
  }
 },
 {
  "id": "286b7109b87a30d727cfbb9a20cdc013f4ce228293e704a399c755da566066a2",
  "eventId": "manual:https://www.sec.gov/Archives/edgar/data/1335258/000133525824000081/lyv-20240520.htm",
  "title": "Ticketmaster（Live Nation）：第三者クラウドデータベースへの不正活動を確認、影響人数は公式未公表",
  "organization": "Live Nation／Ticketmaster",
  "organizationReading": "らいぶねーしょん／ちけっとますたー",
  "occurredAt": null,
  "publishedAt": "2024-05-31",
  "updatedAt": null,
  "sourceUpdatedAt": null,
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "cve": null,
  "summary": "Live Nationは2024年5月31日、Ticketmasterなどが使う第三者のクラウドデータベースで不正な活動があったと、米証券当局への提出資料で公表しました。犯罪グループが『会社のユーザーデータ』と称するものを売りに出したとされていますが、攻撃者側が主張した約5億6,000万人という数字を会社は確認しておらず、影響を受けた人数は公式には公表されていません。顧客向けの通知では、米国・カナダ・メキシコでチケットを買った一部の顧客のメールアドレスや電話番号、暗号化された支払いカード情報などが対象になり得たと説明されています。日本の利用者が中心の対象ではありません。",
  "action": "パスワードは漏えいの対象として公表されていません。北米などでTicketmasterを使ったことがある人は、支払いに使ったカードの明細を確認し、Ticketmasterを名乗る不審な連絡に注意してください。",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "cvss": null,
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください",
  "state": "注意",
  "attackType": "個人情報漏えい",
  "damage": "公式には未確定。顧客向け通知では、米国・カナダ・メキシコでチケットを購入した一部顧客のメールアドレス、電話番号、暗号化された支払いカード情報などが対象になり得たとされた（影響人数は公式未公表）",
  "responseStatus": "公式情報の対処案内を確認",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "sources": [
   {
    "url": "https://www.sec.gov/Archives/edgar/data/1335258/000133525824000081/lyv-20240520.htm",
    "name": "Live Nation Entertainment Form 8-K（2024年5月31日提出）",
    "checkedAt": "2026-11-23"
   }
  ],
  "translations": {
   "ja": {
    "summary": "Live Nationは2024年5月31日、Ticketmasterなどが使う第三者のクラウドデータベースで不正な活動があったと、米証券当局への提出資料で公表しました。犯罪グループが『会社のユーザーデータ』と称するものを売りに出したとされていますが、攻撃者側が主張した約5億6,000万人という数字を会社は確認しておらず、影響を受けた人数は公式には公表されていません。顧客向けの通知では、米国・カナダ・メキシコでチケットを買った一部の顧客のメールアドレスや電話番号、暗号化された支払いカード情報などが対象になり得たと説明されています。日本の利用者が中心の対象ではありません。",
    "action": "パスワードは漏えいの対象として公表されていません。北米などでTicketmasterを使ったことがある人は、支払いに使ったカードの明細を確認し、Ticketmasterを名乗る不審な連絡に注意してください。"
   },
   "en": {}
  },
  "translationStatus": {
   "ja": {
    "summary": "original",
    "action": "original"
   },
   "en": {
    "summary": "pending",
    "action": "pending"
   }
  }
 },
 {
  "id": "8889d2b88eb31768c5c94041a6b0d1c750c4b4b4abda70da992df7018bce7979",
  "eventId": "manual:https://corp.zozo.com/information/20261120-482917/",
  "title": "ZOZO：外部サービス『KARTE』への不正アクセスで顧客情報の漏えいを確認（ZOZOTOWN約1,518万人分など）",
  "organization": "ZOZO",
  "organizationReading": "ぞぞ",
  "occurredAt": "2026-11-13",
  "publishedAt": "2026-11-20",
  "updatedAt": null,
  "sourceUpdatedAt": null,
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "cve": null,
  "summary": "ZOZOは2026年11月20日、利用している外部サービス『KARTE』への不正アクセスにより、KARTE上で管理していた顧客情報の一部が漏れたことを確認したと発表しました。対象は、ZOZOTOWNの会員ID・年齢・性別・郵便番号（約1,518万人、退会者を含む）などで、パスワードは対象に含まれていません。クレジットカード情報の漏えいと二次被害は、現時点で確認されていません。",
  "action": "パスワードは漏えいの対象ではありません。ZOZOを名乗る不審なメールやSMS、電話に注意し、リンクを開いたり添付ファイルを開いたりしないでください。ZOZOからメールなどでパスワードやクレジットカード情報を尋ねることはありません。",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "cvss": null,
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください",
  "state": "注意",
  "attackType": "個人情報漏えい",
  "damage": "ZOZOTOWNお客様情報（退会者含む）：会員ID・年齢・性別・郵便番号 約1,518万人、うちログイン名・メールアドレス・電話番号も対象 約4.7万人。WEAR by ZOZOお客様情報：会員ID・年齢・性別 約1,393万人。ZOZOTOWN出店ブランド担当者情報：会員ID・企業名・氏名 約2.4万人。パスワードは対象外。クレジットカード情報の漏えいは現時点で確認されていない",
  "responseStatus": "公式情報の対処案内を確認",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "sources": [
   {
    "url": "https://corp.zozo.com/information/20261120-482917/",
    "name": "ZOZO公式発表「当社利用の外部サービス「KARTE」への不正アクセスについて」（2026年11月20日）",
    "checkedAt": "2026-11-23"
   }
  ],
  "translations": {
   "ja": {
    "summary": "ZOZOは2026年11月20日、利用している外部サービス『KARTE』への不正アクセスにより、KARTE上で管理していた顧客情報の一部が漏れたことを確認したと発表しました。対象は、ZOZOTOWNの会員ID・年齢・性別・郵便番号（約1,518万人、退会者を含む）などで、パスワードは対象に含まれていません。クレジットカード情報の漏えいと二次被害は、現時点で確認されていません。",
    "action": "パスワードは漏えいの対象ではありません。ZOZOを名乗る不審なメールやSMS、電話に注意し、リンクを開いたり添付ファイルを開いたりしないでください。ZOZOからメールなどでパスワードやクレジットカード情報を尋ねることはありません。"
   },
   "en": {}
  },
  "translationStatus": {
   "ja": {
    "summary": "original",
    "action": "original"
   },
   "en": {
    "summary": "pending",
    "action": "pending"
   }
  }
 },
 {
  "id": "7825ba924dc5b1938179e6673543fdc2675e65371e4d003fd0fa1471fbfee633",
  "eventId": "manual:https://www.rokkatei.co.jp/news/info/20261121-25796/",
  "title": "六花亭オンラインショップ：カード情報約8,000件に流出の可能性、不正利用1件を確認",
  "organization": "六花亭",
  "organizationReading": "ろっかてい",
  "occurredAt": "2026-10-21",
  "publishedAt": "2026-11-21",
  "updatedAt": null,
  "sourceUpdatedAt": null,
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "cve": null,
  "summary": "六花亭は2026年11月21日、オンラインショップへの不正アクセスについて第2報を発表しました。2026年10月21日夜から11月18日午前11時までにカード決済した約8,000件について、カード番号やセキュリティコードなどが流出した可能性があります。第2報では、氏名や住所、電話番号、メールアドレスも対象に加わりました。不正利用が1件確認されています。オンラインショップは停止中です。店頭での購入は対象ではありません。",
  "action": "対象期間にオンラインショップでカード決済した人は、カードの利用明細を確認し、身に覚えのない請求があれば、カード裏面に書かれた発行会社の番号へ連絡してください。カードの再発行もカード会社に相談してください。六花亭やカード会社を名乗る連絡が来ても、カード情報を教えないでください。",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "cvss": null,
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください",
  "state": "注意",
  "attackType": "個人情報漏えい",
  "damage": "対象期間（2026年10月21日21時〜11月18日11時）にオンラインショップでカード決済した約8,000件。クレジットカード番号（全桁）・名義人・有効期限・セキュリティコードに加え、氏名・郵便番号・住所・電話番号・メールアドレスが流出の可能性。不正利用1件を確認",
  "responseStatus": "公式情報の対処案内を確認",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "sources": [
   {
    "url": "https://www.rokkatei.co.jp/news/info/20261121-25796/",
    "name": "六花亭公式発表（第2報、2026年11月21日）",
    "checkedAt": "2026-11-23"
   }
  ],
  "translations": {
   "ja": {
    "summary": "六花亭は2026年11月21日、オンラインショップへの不正アクセスについて第2報を発表しました。2026年10月21日夜から11月18日午前11時までにカード決済した約8,000件について、カード番号やセキュリティコードなどが流出した可能性があります。第2報では、氏名や住所、電話番号、メールアドレスも対象に加わりました。不正利用が1件確認されています。オンラインショップは停止中です。店頭での購入は対象ではありません。",
    "action": "対象期間にオンラインショップでカード決済した人は、カードの利用明細を確認し、身に覚えのない請求があれば、カード裏面に書かれた発行会社の番号へ連絡してください。カードの再発行もカード会社に相談してください。六花亭やカード会社を名乗る連絡が来ても、カード情報を教えないでください。"
   },
   "en": {}
  },
  "translationStatus": {
   "ja": {
    "summary": "original",
    "action": "original"
   },
   "en": {
    "summary": "pending",
    "action": "pending"
   }
  }
 },
 {
  "id": "7139ddbb6a1cfe14e875ebfb519fda353f16d067cfa8b3e46f4dfabb9514c484",
  "eventId": "manual:https://paydon.jp/2026/11/20/newsrelease20261120",
  "title": "Payどん：委託先への不正アクセスで個人情報251,172件の漏えいを確認、全サービス停止",
  "organization": "Payどん",
  "organizationReading": "ぺいどん",
  "occurredAt": null,
  "publishedAt": "2026-11-20",
  "updatedAt": null,
  "sourceUpdatedAt": null,
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "cve": null,
  "summary": "鹿児島の決済アプリ『Payどん』は2026年11月20日、決済を委託しているインフキュリオンの『Wallet Station』への不正アクセスで、利用者の個人情報251,172件が漏れたと発表しました。パスワードも対象に含まれます。サービスは11月20日朝から全て停止していて、再開時期は未定です。銀行に届け出た携帯電話番号へのSMS認証があるため、漏れた情報だけではすぐに取引はできないとしています。",
  "action": "パスワード自体が漏えいの対象です。Payどんと同じパスワードを他のサービスで使っている人は、そのサービスのパスワードを変更してください。Payどん自体のパスワードは、サービスが再開してから変更してください。Payどんや銀行を名乗るメール・SMSのリンクは開かず、パスワードや認証コードを入力しないでください。",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "cvss": null,
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください",
  "state": "注意",
  "attackType": "個人情報漏えい",
  "damage": "漏えい251,172件。会員情報（氏名・生年月日・電話番号・性別・メールアドレス・パスワード）、決済手段（口座情報、ポイント残高、地域振興券ポイント残高）、取引履歴（取引日時・店舗名・取引金額）、加盟店情報（店舗名・電話番号）",
  "responseStatus": "公式情報の対処案内を確認",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "sources": [
   {
    "url": "https://paydon.jp/2026/11/20/newsrelease20261120",
    "name": "Payどん公式発表（2026年11月20日）",
    "checkedAt": "2026-11-23"
   }
  ],
  "translations": {
   "ja": {
    "summary": "鹿児島の決済アプリ『Payどん』は2026年11月20日、決済を委託しているインフキュリオンの『Wallet Station』への不正アクセスで、利用者の個人情報251,172件が漏れたと発表しました。パスワードも対象に含まれます。サービスは11月20日朝から全て停止していて、再開時期は未定です。銀行に届け出た携帯電話番号へのSMS認証があるため、漏れた情報だけではすぐに取引はできないとしています。",
    "action": "パスワード自体が漏えいの対象です。Payどんと同じパスワードを他のサービスで使っている人は、そのサービスのパスワードを変更してください。Payどん自体のパスワードは、サービスが再開してから変更してください。Payどんや銀行を名乗るメール・SMSのリンクは開かず、パスワードや認証コードを入力しないでください。"
   },
   "en": {}
  },
  "translationStatus": {
   "ja": {
    "summary": "original",
    "action": "original"
   },
   "en": {
    "summary": "pending",
    "action": "pending"
   }
  }
 },
 {
  "id": "986870b3b668d60c326b6cd1ebd113d5dbf578a11c1a6032677404bfcdb6c7bf",
  "eventId": "manual:https://tower.jp/",
  "title": "タワーレコード オンライン：不正アクセスで約1,310万件の個人情報流出を確認、サイト停止中",
  "organization": "タワーレコード",
  "organizationReading": "たわーれこーど",
  "occurredAt": "2026-11-19",
  "publishedAt": "2026-11-21",
  "updatedAt": "2026-12-11",
  "sourceUpdatedAt": "2026-12-11",
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "cve": null,
  "summary": "タワーレコードは2026年11月21日、通販サイト『タワーレコード オンライン』への不正アクセスで、タワーレコードメンバーズ登録者の個人情報が流出したと発表しました。対象件数は11月30日の更新で約1,100万件から約1,310万件に訂正され、退会後3年以内の人に加え、データ消去処理が正常に行われなかった退会後3年を過ぎた一部の人も対象に含まれます。パスワードは、そのままでは読めない形に変換された値（ハッシュ値）で漏れています。会員情報にはポイントカード番号が含まれていた可能性があり、クレジットカードの名義人名2,906件の流出も判明しました（カード会社名・カード番号・有効期限・セキュリティコードは含まれていません）。11月30日時点で二次被害は確認されておらず、サイトは停止中で再開時期は未定です（12月11日更新）。",
  "action": "タワーレコードメンバーズのパスワード（変換された値）が対象に含まれます。タワレコと同じパスワードを他のサービスで使っている人は、そのサービスのパスワードを変更してください。タワレコ自体のパスワードは、サイトが再開してから変更してください。タワレコを名乗るメールや連絡のリンク・添付ファイルは開かないでください。本件に関する問い合わせは特設ダイヤル（0120-258-852、9時30分〜18時30分・年中無休）で受け付けています。",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "cvss": null,
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください",
  "state": "注意",
  "attackType": "個人情報漏えい",
  "damage": "約1,310万件（2026年11月30日に約1,100万件から訂正）。ログイン情報（メールアドレス・会員ID・パスワードのハッシュ値）、会員情報（氏名・フリガナ・ニックネーム・生年月日・性別・郵便番号、ポイントカード番号は流出の可能性）、配送先情報（住所・宛名・電話番号）、クレジットカード情報は名義人名のみ2,906件（カード会社名・カード番号・有効期限・セキュリティコードは含まれていない）。11月21日公表時の内訳は、ログイン情報10,214,652件、会員情報2,784,514件、配送先情報776,953件。対象には退会後3年以内の人に加え、データ消去処理が正常に行われなかった退会後3年を過ぎた一部の人も含まれる",
  "responseStatus": "公式情報の対処案内を確認",
  "confirmation": "公式一次情報を確認（2026年12月14日に公式ページで直接確認、12月11日更新まで反映）。一般向け選定条件を満たす記事",
  "sources": [
   {
    "url": "https://tower.jp/",
    "name": "タワーレコード公式「「タワーレコード オンライン」への不正アクセスおよび個人情報流出に関するお詫びとお知らせ」（2026年11月21日公開、12月11日更新）。2026年12月14日時点でシステムメンテナンス中のためトップページに本お知らせが直接表示されており、固有の個別ページURLは確認できなかった。投入時にトップページの表示を再確認すること",
    "checkedAt": "2026-12-14"
   }
  ],
  "translations": {
   "ja": {
    "summary": "タワーレコードは2026年11月21日、通販サイト『タワーレコード オンライン』への不正アクセスで、タワーレコードメンバーズ登録者の個人情報が流出したと発表しました。対象件数は11月30日の更新で約1,100万件から約1,310万件に訂正され、退会後3年以内の人に加え、データ消去処理が正常に行われなかった退会後3年を過ぎた一部の人も対象に含まれます。パスワードは、そのままでは読めない形に変換された値（ハッシュ値）で漏れています。会員情報にはポイントカード番号が含まれていた可能性があり、クレジットカードの名義人名2,906件の流出も判明しました（カード会社名・カード番号・有効期限・セキュリティコードは含まれていません）。11月30日時点で二次被害は確認されておらず、サイトは停止中で再開時期は未定です（12月11日更新）。",
    "action": "タワーレコードメンバーズのパスワード（変換された値）が対象に含まれます。タワレコと同じパスワードを他のサービスで使っている人は、そのサービスのパスワードを変更してください。タワレコ自体のパスワードは、サイトが再開してから変更してください。タワレコを名乗るメールや連絡のリンク・添付ファイルは開かないでください。本件に関する問い合わせは特設ダイヤル（0120-258-852、9時30分〜18時30分・年中無休）で受け付けています。"
   },
   "en": {}
  },
  "translationStatus": {
   "ja": {
    "summary": "original",
    "action": "original"
   },
   "en": {
    "summary": "pending",
    "action": "pending"
   }
  }
 },
 {
  "action": "モンベルと同じログインID・パスワードを他のサービスでも使っている人は、そのサービスのパスワードを速やかに変更してください（モンベルのサイト自体は停止中のため、再開後にモンベル側も変更してください）。登録メールアドレス宛てに「iCloudの容量不足」を装う不審なメールが確認されています。モンベルからメールや電話でカード番号やパスワードを尋ねることはありません。個別連絡は専用メールアドレス（security-support@montbell.com）からで、本文にURLは記載されません。",
  "attackType": "個人情報漏えい",
  "confirmation": "公式一次情報を確認（2026年12月14日に公式ページで直接確認、12月11日更新・第2報まで反映）。一般向け選定条件を満たす記事",
  "cve": null,
  "cvss": null,
  "damage": "対象件数約439万件（重複を含む）、対象人数約312万人（2026年12月11日第2報）。個人情報の対象：2015年10月1日午前0時〜2026年12月3日午前8時1分のモンベルクラブ会員およびサイト申込・手続き者（ふるさと納税含む、情報削除依頼者は除く）。項目：氏名・住所（ふるさと納税利用者は住民票上の住所を含む）・電話番号・性別・生年月日・メールアドレス・お客さま番号・ログインID・暗号化（ハッシュ化）されたログインパスワード・保有ポイント数。カード情報の対象：2026年12月7日午前7時17分時点で支払い方法としてカード情報を登録（保存）していた人で、カード番号の一部（上2桁と下3桁または4桁）と有効期限。全桁とセキュリティコードは保持していない。不正取得は12月3日午前8時1分と12月7日午前7時17分の2回。侵入経路はファイルをアップロードする機能の脆弱性",
  "eventId": "manual:https://www.montbell.jp/",
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "id": "f0f98b9fe6f88ccfbd6cdc7b211424ef9f0e01c016d9dc010f209c6eea41c422",
  "occurredAt": "2026-12-03",
  "organization": "モンベル",
  "organizationReading": "もんべる",
  "publishedAt": "2026-12-08",
  "responseStatus": "公式情報の対処案内を確認",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "sourceUpdatedAt": "2026-12-11",
  "sources": [
   {
    "url": "https://www.montbell.jp/",
    "name": "モンベル公式「モンベル・ウェブサイトへの不正アクセスに伴う個人情報漏えいに関するお詫びとお知らせ」（2026年12月8日掲載、12月11日更新・第2報）。2026年12月14日時点でトップページ自体が本お知らせを表示しており、分離した個別ページURLは公式ページ上で確認できなかった。投入時にトップページの表示を再確認すること",
    "checkedAt": "2026-12-14"
   }
  ],
  "state": "注意",
  "summary": "モンベルは2026年12月8日、モンベル・ウェブサイト（montbell.jp）への不正アクセスにより、顧客の個人情報が漏えいしたと発表しました。12月11日の第2報で、侵入経路はファイルをアップロードする機能の脆弱性を突いた攻撃だったこと、不正取得が12月3日午前8時1分と12月7日午前7時17分の2回あったことが分かりました。対象は約439万件（重複を含む）で、対象人数は約312万人とされています。対象者は、2015年10月1日から2026年12月3日午前8時1分までにモンベルクラブ会員だった人と、同サイトで申し込み・手続き（ふるさと納税を含む）をした人（情報削除依頼済みの人を除く）です。暗号化（ハッシュ化）されたログインパスワードや、支払い方法として登録されていたクレジットカード番号の一部も含まれます。ウェブサイトはサービスを停止しており、再開時期は未定です。",
  "title": "モンベル：ウェブサイトへの不正アクセスで個人情報約439万件・約312万人分が漏えい",
  "translationStatus": {
   "en": {
    "action": "pending",
    "summary": "pending"
   },
   "ja": {
    "action": "original",
    "summary": "original"
   }
  },
  "translations": {
   "en": {},
   "ja": {
    "action": "モンベルと同じログインID・パスワードを他のサービスでも使っている人は、そのサービスのパスワードを速やかに変更してください（モンベルのサイト自体は停止中のため、再開後にモンベル側も変更してください）。登録メールアドレス宛てに「iCloudの容量不足」を装う不審なメールが確認されています。モンベルからメールや電話でカード番号やパスワードを尋ねることはありません。個別連絡は専用メールアドレス（security-support@montbell.com）からで、本文にURLは記載されません。",
    "summary": "モンベルは2026年12月8日、モンベル・ウェブサイト（montbell.jp）への不正アクセスにより、顧客の個人情報が漏えいしたと発表しました。12月11日の第2報で、侵入経路はファイルをアップロードする機能の脆弱性を突いた攻撃だったこと、不正取得が12月3日午前8時1分と12月7日午前7時17分の2回あったことが分かりました。対象は約439万件（重複を含む）で、対象人数は約312万人とされています。対象者は、2015年10月1日から2026年12月3日午前8時1分までにモンベルクラブ会員だった人と、同サイトで申し込み・手続き（ふるさと納税を含む）をした人（情報削除依頼済みの人を除く）です。暗号化（ハッシュ化）されたログインパスワードや、支払い方法として登録されていたクレジットカード番号の一部も含まれます。ウェブサイトはサービスを停止しており、再開時期は未定です。"
   }
  },
  "updatedAt": "2026-12-11",
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください"
 },
 {
  "action": "パスワードは漏えいの対象外ですが、学研はサービス再開後のパスワード変更を推奨しています。再開したサービスでは、Gakken IDのパスワードを変更してください。個別サービスの再開状況は運営各社の公式サイトで確認してください。学研を名乗るメールやSMSのリンクは開かず、公式サイトや公式アプリから確認してください。お子さんの情報を登録している場合は、学研や学校などを名乗る連絡にも注意してください。",
  "attackType": "個人情報漏えい",
  "confirmation": "公式一次情報を確認（2026年12月14日に第2報の公式ページで直接確認）。一般向け選定条件を満たす記事",
  "cve": null,
  "cvss": null,
  "damage": "最大約262万件（2,625,279件）。項目：Gakken ID・氏名・生年月日・性別・住所・電話番号・メールアドレスなど（子ども含む、利用サービスにより項目は異なる）。パスワード・クレジットカード情報・要配慮個人情報・マイナンバーや免許証の情報は対象外。漏えいの詳細と影響範囲は調査中（2026年12月11日第2報時点）",
  "eventId": "manual:https://www.gakken.co.jp/ja/news/20269370289940480.html",
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "id": "1c2904d6edddc2855d4636dd59aa7d2dbdc4f4f2cd0e41ff8eb8290758eb5d93",
  "occurredAt": null,
  "organization": "学研（Gakken ID）",
  "organizationReading": "がっけん",
  "publishedAt": "2026-12-10",
  "responseStatus": "公式情報の対処案内を確認",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "sourceUpdatedAt": "2026-12-11",
  "sources": [
   {
    "url": "https://www.gakken.co.jp/ja/news/20269370289940480.html",
    "name": "学研ホールディングス公式「Gakken IDへの不正アクセスおよび関連サービスの停止に関するお知らせとお詫び（第1報）」（2026年12月10日）",
    "checkedAt": "2026-12-13"
   },
   {
    "url": "https://www.gakken.co.jp/ja/news/20269370289940485.html",
    "name": "学研ホールディングス公式「Gakken IDへの不正アクセスを受けた関連サービスの再開について（第2報）」（2026年12月11日）",
    "checkedAt": "2026-12-14"
   }
  ],
  "state": "注意",
  "summary": "学研は2026年12月10日、共通ID「Gakken ID」の利用者情報が漏えいした可能性があると発表しました（第1報）。対象は最大約262万件で、子どもの情報も含まれます。Gakken ID・氏名・生年月日・性別・住所・電話番号・メールアドレスなどが対象で、パスワードとクレジットカード情報は対象外とされています。12月11日の第2報では、安全性の確保が確認されたサイトから順次サービスを再開していること、12月11日17時時点で二次被害は確認されていないこと、漏えいした個人情報の詳細と影響範囲は引き続き調査中であることが案内されています。",
  "title": "学研「Gakken ID」：個人情報最大約262万件が漏えいした可能性",
  "translationStatus": {
   "en": {
    "action": "pending",
    "summary": "pending"
   },
   "ja": {
    "action": "original",
    "summary": "original"
   }
  },
  "translations": {
   "en": {},
   "ja": {
    "action": "パスワードは漏えいの対象外ですが、学研はサービス再開後のパスワード変更を推奨しています。再開したサービスでは、Gakken IDのパスワードを変更してください。個別サービスの再開状況は運営各社の公式サイトで確認してください。学研を名乗るメールやSMSのリンクは開かず、公式サイトや公式アプリから確認してください。お子さんの情報を登録している場合は、学研や学校などを名乗る連絡にも注意してください。",
    "summary": "学研は2026年12月10日、共通ID「Gakken ID」の利用者情報が漏えいした可能性があると発表しました（第1報）。対象は最大約262万件で、子どもの情報も含まれます。Gakken ID・氏名・生年月日・性別・住所・電話番号・メールアドレスなどが対象で、パスワードとクレジットカード情報は対象外とされています。12月11日の第2報では、安全性の確保が確認されたサイトから順次サービスを再開していること、12月11日17時時点で二次被害は確認されていないこと、漏えいした個人情報の詳細と影響範囲は引き続き調査中であることが案内されています。"
   }
  },
  "updatedAt": "2026-12-11",
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください"
 },
 {
  "action": "パスワード・暗証番号の漏えいは確認されていません。楽天証券はパスキーの設定を案内しています。2,000円の支払い方法は決まり次第、対象者に個別に案内されます。「受け取り手続き」をうたってURLを開かせたり口座番号やパスワードを入力させたりするメール・SMS・電話には応じず、公式窓口（0120-862-274）で確認してください。楽天証券から送るメールにはURLが記載されていません。口座の取引履歴に覚えのないものがないかも確認してください。",
  "attackType": "個人情報漏えい",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "cve": null,
  "cvss": null,
  "damage": "個人情報の漏えい約441万件（氏名・カナ氏名・生年月日・住所・電話番号・性別・国籍・FAX番号・入金先口座情報など）。うち商品別資産情報約168万件、申告年収情報約1.4万件、申告資産情報約271万件。部店・お客様コードとログインIDに限った漏えいは約1,198万口座。パスワード・暗証番号を含む取引に必要な情報の漏えいは未確認。退会者・口座未開設の申込者の情報も含む",
  "eventId": "manual:https://www.rakuten-sec.co.jp/web/info/info20261211-05.html",
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "id": "c43469656375a86d11b5bd0a75c8484b7e6601ee27a04d8e78ec1a501569ab6f",
  "occurredAt": null,
  "organization": "楽天証券",
  "organizationReading": "らくてんしょうけん",
  "publishedAt": "2026-11-17",
  "responseStatus": "公式情報の対処案内を確認",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "sourceUpdatedAt": null,
  "sources": [
   {
    "checkedAt": "2026-12-13",
    "name": "楽天証券公式「お客様情報漏えいに関する取り組み進捗およびお客様への対応について（第4報）」（2026年12月11日）",
    "url": "https://www.rakuten-sec.co.jp/web/info/info20261211-05.html"
   }
  ],
  "state": "注意",
  "summary": "楽天証券は2026年11月17日に顧客情報漏えいの可能性を発表し、同年11月24日の第2報で、氏名・住所・電話番号などの個人情報の漏えいが約441万件であることを確認したと公表しました（口座を持つ顧客約322万口座分と、口座未開設の申込者約119万件分。重複の可能性あり）。部店・お客様コードとログインIDに限った漏えいは約1,198万口座です。12月11日の第4報では、個人情報に加えて商品別資産情報・申告年収情報・申告資産情報のうち1つ以上が漏えいした顧客（約271万件）に、お詫びとして1人あたり2,000円の現金相当を支払うと発表しました。パスワード・暗証番号の漏えいと、本件に起因する不正取引は確認されていません。",
  "title": "楽天証券：顧客情報約441万件の漏えいを確認、資産情報が漏れた約271万件に1人2,000円相当のお詫び",
  "translationStatus": {
   "en": {
    "action": "pending",
    "summary": "pending"
   },
   "ja": {
    "action": "original",
    "summary": "original"
   }
  },
  "translations": {
   "en": {},
   "ja": {
    "action": "パスワード・暗証番号の漏えいは確認されていません。楽天証券はパスキーの設定を案内しています。2,000円の支払い方法は決まり次第、対象者に個別に案内されます。「受け取り手続き」をうたってURLを開かせたり口座番号やパスワードを入力させたりするメール・SMS・電話には応じず、公式窓口（0120-862-274）で確認してください。楽天証券から送るメールにはURLが記載されていません。口座の取引履歴に覚えのないものがないかも確認してください。",
    "summary": "楽天証券は2026年11月17日に顧客情報漏えいの可能性を発表し、同年11月24日の第2報で、氏名・住所・電話番号などの個人情報の漏えいが約441万件であることを確認したと公表しました（口座を持つ顧客約322万口座分と、口座未開設の申込者約119万件分。重複の可能性あり）。部店・お客様コードとログインIDに限った漏えいは約1,198万口座です。12月11日の第4報では、個人情報に加えて商品別資産情報・申告年収情報・申告資産情報のうち1つ以上が漏えいした顧客（約271万件）に、お詫びとして1人あたり2,000円の現金相当を支払うと発表しました。パスワード・暗証番号の漏えいと、本件に起因する不正取引は確認されていません。"
   }
  },
  "updatedAt": "2026-12-11",
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください"
 },
 {
  "action": "パスワードの流出はないため、パスワード変更は必須ではありません。西松屋は会員へ順次メールで個別に連絡するとしています。登録したメールアドレス（迷惑メールフォルダを含む）を確認してください。西松屋を名乗るメールでも、リンクや添付ファイルは開かず、パスワードやカード情報を入力しないでください。心当たりの確認は公式窓口（0120-7-24028）や公式サイトのフォームから行ってください。退会済みの人も対象に含まれるため、現在アプリを使っていないことだけでは対象外とは言えません。",
  "attackType": "個人情報漏えい",
  "confirmation": "公式一次情報を確認（2026年12月14日に公式発表ページで直接確認）。一般向け選定条件を満たす記事",
  "cve": null,
  "cvss": null,
  "damage": "最大約214万件（上限値。退会者を含む全会員の一部）。項目：アプリ会員番号・メールアドレス・ニックネーム・郵便番号・出産予定月・子どもの性別と生年月（最大5人）・会員ランク・保有クローバー（ポイント）・システム上の識別ID。氏名・住所・電話番号・クレジットカード情報は当該システムに保有なし。ログイン用パスワードの流出なし",
  "eventId": "manual:https://www.24028-net.jp/topics_detail.html?info_id=5830",
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "id": "720042cf474bc934d9b7a0abc8757f892d2bc2624f51229c270cbc48265e63cb",
  "occurredAt": "2026-12-07",
  "organization": "西松屋チェーン",
  "organizationReading": "にしまつやちぇーん",
  "publishedAt": "2026-12-11",
  "responseStatus": "公式情報の対処案内を確認",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "sourceUpdatedAt": "2026-12-11",
  "sources": [
   {
    "url": "https://www.24028-net.jp/topics_detail.html?info_id=5830",
    "name": "西松屋公式オンラインストア「「西松屋アプリ」システムへの不正アクセスによる会員情報流出に関するお詫びとお知らせ」（2026年12月11日）",
    "checkedAt": "2026-12-14"
   },
   {
    "url": "https://www.nikkei.com/article/DGXZQOUF119QX0R11C26A2000000/",
    "name": "日本経済新聞「西松屋、会員情報214万件漏洩か」（2026年12月11日）",
    "checkedAt": "2026-12-13"
   }
  ],
  "state": "注意",
  "summary": "西松屋チェーンは2026年12月11日、「西松屋アプリ」のシステムへの不正アクセス（12月7日〜8日）により、西松屋アプリと公式オンラインストアの会員情報の一部（退会者を含む）が外部に流出したと発表しました。規模は最大約214万件です。出産予定月や子どもの性別・生年月も対象に含まれます。氏名・住所・電話番号・クレジットカード情報は当該システムに保有しておらず、ログイン用パスワードの流出もないと確認されています。情報の不正利用は確認されていません。アプリは12月8日から停止中で再開時期は未定、公式オンラインストアは12月10日に通常営業を再開しています。",
  "title": "西松屋：アプリと公式オンラインストアの会員情報最大約214万件が流出",
  "translationStatus": {
   "en": {
    "action": "pending",
    "summary": "pending"
   },
   "ja": {
    "action": "original",
    "summary": "original"
   }
  },
  "translations": {
   "en": {},
   "ja": {
    "action": "パスワードの流出はないため、パスワード変更は必須ではありません。西松屋は会員へ順次メールで個別に連絡するとしています。登録したメールアドレス（迷惑メールフォルダを含む）を確認してください。西松屋を名乗るメールでも、リンクや添付ファイルは開かず、パスワードやカード情報を入力しないでください。心当たりの確認は公式窓口（0120-7-24028）や公式サイトのフォームから行ってください。退会済みの人も対象に含まれるため、現在アプリを使っていないことだけでは対象外とは言えません。",
    "summary": "西松屋チェーンは2026年12月11日、「西松屋アプリ」のシステムへの不正アクセス（12月7日〜8日）により、西松屋アプリと公式オンラインストアの会員情報の一部（退会者を含む）が外部に流出したと発表しました。規模は最大約214万件です。出産予定月や子どもの性別・生年月も対象に含まれます。氏名・住所・電話番号・クレジットカード情報は当該システムに保有しておらず、ログイン用パスワードの流出もないと確認されています。情報の不正利用は確認されていません。アプリは12月8日から停止中で再開時期は未定、公式オンラインストアは12月10日に通常営業を再開しています。"
   }
  },
  "updatedAt": null,
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください"
 },
 {
  "action": "パスワードとクレジットカード番号は対象外です。イベントへの登録やチケット購入でeventos利用企業のサービスを使った覚えがある人は、その企業からの連絡を確認してください。eventosや利用企業を名乗る不審なメール・SMS・電話のリンクは開かず、企業の公式サイトから確認してください。対象かどうか分からない場合は、登録したイベントの主催企業へ公式窓口から問い合わせてください。",
  "attackType": "個人情報漏えい",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "cve": null,
  "cvss": null,
  "damage": "約198万件（現時点で確認できた件数）。利用企業担当者：氏名・メールアドレス・電話番号など。会員：氏名・メールアドレス・電話番号・住所・生年月日・性別・勤務先/部署/役職・会員ID/ログインID・チケット購入/決済履歴・アンケート回答・利用企業独自の登録項目など（項目は企業・イベントにより異なる）。クレジットカード番号とパスワードは含まれていないことを確認",
  "eventId": "manual:https://eventos.tokyo/ibehaku/news/20261211-incident/",
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "id": "1355fc1e7eaa7813903a05723ed25c314da42693f0021f9a9ad161c741ecb9d7",
  "occurredAt": "2026-12-08",
  "organization": "bravesoft（eventos）",
  "organizationReading": "ぶれいぶそふと",
  "publishedAt": "2026-12-11",
  "responseStatus": "公式情報の対処案内を確認",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "sourceUpdatedAt": null,
  "sources": [
   {
    "checkedAt": "2026-12-13",
    "name": "bravesoft公式「当社サービス『eventos』への不正アクセスによる個人情報の漏えいについて（お詫び）」（2026年12月11日）",
    "url": "https://eventos.tokyo/ibehaku/news/20261211-incident/"
   }
  ],
  "state": "注意",
  "summary": "bravesoftは2026年12月11日、イベント運営サービス「eventos」の管理画面に第三者が不正にログインし、利用企業の担当者情報と、利用企業74社（現時点で確認できた社数）のイベントに登録された会員の個人情報が外部に流出したおそれがあると発表しました。件数は約198万件（現時点で確認できた件数）です。クレジットカード番号とパスワードは、流出したおそれのある情報に含まれていないことが確認されています。情報の不正利用は確認されていません。一部の利用企業（東京ディズニーリゾート関連など）も個別に影響を公表しています。",
  "title": "bravesoft「eventos」：管理画面への不正ログインで利用企業74社の会員情報約198万件が流出のおそれ",
  "translationStatus": {
   "en": {
    "action": "pending",
    "summary": "pending"
   },
   "ja": {
    "action": "original",
    "summary": "original"
   }
  },
  "translations": {
   "en": {},
   "ja": {
    "action": "パスワードとクレジットカード番号は対象外です。イベントへの登録やチケット購入でeventos利用企業のサービスを使った覚えがある人は、その企業からの連絡を確認してください。eventosや利用企業を名乗る不審なメール・SMS・電話のリンクは開かず、企業の公式サイトから確認してください。対象かどうか分からない場合は、登録したイベントの主催企業へ公式窓口から問い合わせてください。",
    "summary": "bravesoftは2026年12月11日、イベント運営サービス「eventos」の管理画面に第三者が不正にログインし、利用企業の担当者情報と、利用企業74社（現時点で確認できた社数）のイベントに登録された会員の個人情報が外部に流出したおそれがあると発表しました。件数は約198万件（現時点で確認できた件数）です。クレジットカード番号とパスワードは、流出したおそれのある情報に含まれていないことが確認されています。情報の不正利用は確認されていません。一部の利用企業（東京ディズニーリゾート関連など）も個別に影響を公表しています。"
   }
  },
  "updatedAt": null,
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください"
 },
 {
  "action": "2026年11月26日〜12月8日にニッセンオンラインへログインした覚えがある人は、カードの利用明細に覚えのない請求がないか確認してください。対象の人には順次メールで個別に連絡が来る予定です。12月7日〜8日に届いた「質問が届きました」「回答が来ました」という不審な通知は、開いただけでウイルスにかかるものではないため、そのまま削除してください。パスワードは対象外ですが、同じパスワードを他でも使っている場合は変更を検討してください。ニッセンを名乗るメールやSMSのリンクは開かず、公式サイトから確認してください。ニッセンからメールでパスワードやカード情報を尋ねることはありません。問い合わせはお客様サービスセンター（0120-919-132、午前9時〜午後9時）へ。",
  "attackType": "個人情報漏えい",
  "confirmation": "公式一次情報を確認（2026年12月14日に公式発表ページで直接確認。ページに発表日の表示がないため、発表日2026年12月9日は報道で裏付け）。一般向け選定条件を満たす記事",
  "cve": null,
  "cvss": null,
  "damage": "対象：2026年11月26日〜12月8日にログインして閲覧した人の一部。件数は調査中。項目：マイページに表示される会員情報（氏名・住所・電話番号・生年月日・メールアドレス、クレジットカード情報の一部＝上6桁・下2桁・有効期限・名義。決済は不可と会社説明）、訪問者ID（このIDでログインはできないと会社説明）、スマートフォンアプリ利用時の一部認証トークン（判明した該当トークンは無効化済み）。パスワードは対象外。別途、12月7日〜8日にQ&A自動通知の悪用で不審なメール・プッシュ通知が配信された（開封だけでウイルス感染はしないと案内）",
  "eventId": "manual:https://www.nissen.co.jp/oshirase/261208/",
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "id": "1fad72fd4372cc28bce6e693ba4fa877a909f3a04a49fb34d7226df0e2890687",
  "occurredAt": null,
  "organization": "ニッセン",
  "organizationReading": "にっせん",
  "publishedAt": "2026-12-09",
  "responseStatus": "公式情報の対処案内を確認",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "sourceUpdatedAt": "2026-12-09",
  "sources": [
   {
    "url": "https://www.nissen.co.jp/oshirase/261208/",
    "name": "ニッセン公式「弊社サイトへの不正アクセスによる情報漏えいおよび不審なメール・通知配信に関するお詫びとお知らせ（第一報）」",
    "checkedAt": "2026-12-14"
   }
  ],
  "state": "注意",
  "summary": "ニッセンは2026年12月9日、「ニッセンオンライン」への不正アクセスにより、2026年11月26日〜12月8日にログインして閲覧した人の一部の情報が漏えいした可能性があると発表しました（第一報）。件数は調査中です。氏名・住所・電話番号・生年月日・メールアドレスに加え、クレジットカード情報の一部（上6桁・下2桁・有効期限・名義）、訪問者ID、スマートフォンアプリ利用時の一部認証トークンが対象で、会社はカード情報の一部では決済はできないと説明し、該当する認証トークンは無効化済みとしています。パスワードは対象外です。あわせて12月7日〜8日に、商品の質問と回答（Q&A）の自動通知が悪用され、不審なメールやアプリ通知が配信されましたが、開封しただけでウイルスに感染するものではないと案内されています。",
  "title": "ニッセン「ニッセンオンライン」：ログインして閲覧した人の情報とカード情報の一部が漏えいした可能性",
  "translationStatus": {
   "en": {
    "action": "pending",
    "summary": "pending"
   },
   "ja": {
    "action": "original",
    "summary": "original"
   }
  },
  "translations": {
   "en": {},
   "ja": {
    "action": "2026年11月26日〜12月8日にニッセンオンラインへログインした覚えがある人は、カードの利用明細に覚えのない請求がないか確認してください。対象の人には順次メールで個別に連絡が来る予定です。12月7日〜8日に届いた「質問が届きました」「回答が来ました」という不審な通知は、開いただけでウイルスにかかるものではないため、そのまま削除してください。パスワードは対象外ですが、同じパスワードを他でも使っている場合は変更を検討してください。ニッセンを名乗るメールやSMSのリンクは開かず、公式サイトから確認してください。ニッセンからメールでパスワードやカード情報を尋ねることはありません。問い合わせはお客様サービスセンター（0120-919-132、午前9時〜午後9時）へ。",
    "summary": "ニッセンは2026年12月9日、「ニッセンオンライン」への不正アクセスにより、2026年11月26日〜12月8日にログインして閲覧した人の一部の情報が漏えいした可能性があると発表しました（第一報）。件数は調査中です。氏名・住所・電話番号・生年月日・メールアドレスに加え、クレジットカード情報の一部（上6桁・下2桁・有効期限・名義）、訪問者ID、スマートフォンアプリ利用時の一部認証トークンが対象で、会社はカード情報の一部では決済はできないと説明し、該当する認証トークンは無効化済みとしています。パスワードは対象外です。あわせて12月7日〜8日に、商品の質問と回答（Q&A）の自動通知が悪用され、不審なメールやアプリ通知が配信されましたが、開封しただけでウイルスに感染するものではないと案内されています。"
   }
  },
  "updatedAt": null,
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください"
 },
 {
  "action": "2026年9月14日以降にインターネットで本人申告・本人開示を申し込んだ人は、個人信用情報センターや関係先を装ったフィッシングメール・SMS・電話・郵便物に注意してください。対象のお客さまにはメール・書面等で通知する予定とされており、対象かどうかは問い合わせでも確認できます。本人申告を急ぐ場合は郵送での申し込みが可能です（本人開示の郵送は現在、相続に伴うもののみ）。問い合わせは全国銀行個人信用情報センター（0120-540-558、携帯電話等からは03-3214-5020、月曜日〜金曜日午前9時〜午後5時、祝日と12月31日〜1月3日を除く）へ。",
  "attackType": "個人情報漏えい",
  "confirmation": "公式一次情報を確認（2026年12月14日に公式発表ページで直接確認。12月11日以降の続報は公式サイトで確認できなかった）。一般向け選定条件を満たす記事",
  "cve": null,
  "cvss": null,
  "damage": "延べ約12万4千人分（2026年9月14日以降のインターネット申込者）。本人申告約11万2千人、本人開示約1万2千人。項目：氏名・住所・生年月日・電話番号・メールアドレス、入力した人は勤務先名・勤務先電話番号。本人開示のうち約8千人は登録情報開示報告書（借り入れ情報等）、旧姓・旧住所での開示を併せて申し込んだ人は本人確認書類の画像（人数は確認中）も対象。公式発表では個人情報の一部が外部へ流出した可能性があることを確認し、詳細は調査中とされている。悪用の有無は公式発表では明言されておらず、12月11日の記者会見では、持ち出し・悪用のケースは現時点で確認されていないと報じられている",
  "eventId": "manual:https://www.zenginkyo.or.jp/news/2026/n121001/",
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "id": "2448434c965db30d533805f22719f078b2dc7cd7f605e9780c9cf146843116be",
  "occurredAt": "2026-12-09",
  "organization": "全国銀行協会（全国銀行個人信用情報センター）",
  "organizationReading": "ぜんこくぎんこうきょうかい",
  "publishedAt": "2026-12-10",
  "responseStatus": "公式情報の対処案内を確認",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "sourceUpdatedAt": "2026-12-10",
  "sources": [
   {
    "url": "https://www.zenginkyo.or.jp/news/2026/n121001/",
    "name": "全国銀行協会公式「全国銀行個人信用情報センターのインターネット本人申告・本人開示システムに対する不正アクセス発生による個人情報流出の可能性について」（2026年12月10日）",
    "checkedAt": "2026-12-14"
   },
   {
    "url": "https://www.sankei.com/article/20261211-AKK5YKHYH5NBJM7WEDO6ORBKOA/",
    "name": "産経ニュース「全国銀行協会、12万件の個人情報流出を謝罪」（2026年12月11日記者会見の報道）",
    "checkedAt": "2026-12-13"
   }
  ],
  "state": "注意",
  "summary": "全国銀行協会は2026年12月10日、全国銀行個人信用情報センターのインターネット本人申告・本人開示システムが不正アクセスを受け、約12万4千人分の個人情報が外部へ流出した可能性があると発表しました。対象は2026年9月14日以降にインターネットで本人申告を申し込んだ約11万2千人と、本人開示を申し込んだ約1万2千人で、本人開示のうち約8千人分は借り入れ情報などを記した登録情報開示報告書も対象です。公式発表では詳細は調査中とされ、12月11日の記者会見では、情報が外部に持ち出されたり悪用されたりしたケースは現時点で確認されていないと報じられています。インターネットでの受付は休止中で、再開時期は未定です。対象のお客さまにはメール・書面等で通知する予定とされています。",
  "title": "全国銀行協会（個人信用情報センター）：本人申告・本人開示システムへの不正アクセスで約12.4万人分が流出した可能性",
  "translationStatus": {
   "en": {
    "action": "pending",
    "summary": "pending"
   },
   "ja": {
    "action": "original",
    "summary": "original"
   }
  },
  "translations": {
   "en": {},
   "ja": {
    "action": "2026年9月14日以降にインターネットで本人申告・本人開示を申し込んだ人は、個人信用情報センターや関係先を装ったフィッシングメール・SMS・電話・郵便物に注意してください。対象のお客さまにはメール・書面等で通知する予定とされており、対象かどうかは問い合わせでも確認できます。本人申告を急ぐ場合は郵送での申し込みが可能です（本人開示の郵送は現在、相続に伴うもののみ）。問い合わせは全国銀行個人信用情報センター（0120-540-558、携帯電話等からは03-3214-5020、月曜日〜金曜日午前9時〜午後5時、祝日と12月31日〜1月3日を除く）へ。",
    "summary": "全国銀行協会は2026年12月10日、全国銀行個人信用情報センターのインターネット本人申告・本人開示システムが不正アクセスを受け、約12万4千人分の個人情報が外部へ流出した可能性があると発表しました。対象は2026年9月14日以降にインターネットで本人申告を申し込んだ約11万2千人と、本人開示を申し込んだ約1万2千人で、本人開示のうち約8千人分は借り入れ情報などを記した登録情報開示報告書も対象です。公式発表では詳細は調査中とされ、12月11日の記者会見では、情報が外部に持ち出されたり悪用されたりしたケースは現時点で確認されていないと報じられています。インターネットでの受付は休止中で、再開時期は未定です。対象のお客さまにはメール・書面等で通知する予定とされています。"
   }
  },
  "updatedAt": "2026-12-11",
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください"
 },
 {
  "action": "パスワードとクレジットカード情報は対象外です。AOKIやORIHICAを名乗る不審なメール・SMS・電話に注意し、リンクを開いたり個人情報を入力したりしないでください。確認は公式オンラインショップのお知らせから行ってください。",
  "attackType": "個人情報漏えい",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "cve": null,
  "cvss": null,
  "damage": "件数は調査中。項目：会員ID・メールアドレス・氏名（カナ含む）・郵便番号・電話番号・住所・IPアドレス。クレジットカード情報とパスワードは含まれていないことを確認。外部への持ち出しの事実・痕跡は現時点で未確認",
  "eventId": "manual:https://www.release.tdnet.info/inbs/140120261202590494.pdf",
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "id": "eb518c38f379fbc82128c0455ea124a148780965ec772a5483edccc3934182f1",
  "occurredAt": null,
  "organization": "AOKI（AOKI・ORIHICA公式オンラインショップ）",
  "organizationReading": "あおき",
  "publishedAt": "2026-12-02",
  "responseStatus": "公式情報の対処案内を確認",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "sourceUpdatedAt": null,
  "sources": [
   {
    "checkedAt": "2026-12-13",
    "name": "AOKIホールディングス適時開示「業務委託企業への不正アクセスによる個人情報漏えいの可能性に関するお知らせ」（2026年12月2日）",
    "url": "https://www.release.tdnet.info/inbs/140120261202590494.pdf"
   }
  ],
  "state": "注意",
  "summary": "AOKIホールディングスは2026年12月2日、AOKIとORIHICAの公式オンラインショップで導入している外部システム（再委託先アクル提供）への不正アクセスにより、顧客の個人情報の一部が外部に漏えいした可能性があると発表しました。現時点で顧客情報が外部に持ち出された事実や痕跡は確認されていませんが、漏えいを完全に否定できないため調査が続いています。対象の総件数は調査中です。クレジットカード情報とパスワードは含まれていないことが確認されています。",
  "title": "AOKI・ORIHICA公式オンラインショップ：委託先システムへの不正アクセスで個人情報が漏えいした可能性",
  "translationStatus": {
   "en": {
    "action": "pending",
    "summary": "pending"
   },
   "ja": {
    "action": "original",
    "summary": "original"
   }
  },
  "translations": {
   "en": {},
   "ja": {
    "action": "パスワードとクレジットカード情報は対象外です。AOKIやORIHICAを名乗る不審なメール・SMS・電話に注意し、リンクを開いたり個人情報を入力したりしないでください。確認は公式オンラインショップのお知らせから行ってください。",
    "summary": "AOKIホールディングスは2026年12月2日、AOKIとORIHICAの公式オンラインショップで導入している外部システム（再委託先アクル提供）への不正アクセスにより、顧客の個人情報の一部が外部に漏えいした可能性があると発表しました。現時点で顧客情報が外部に持ち出された事実や痕跡は確認されていませんが、漏えいを完全に否定できないため調査が続いています。対象の総件数は調査中です。クレジットカード情報とパスワードは含まれていないことが確認されています。"
   }
  },
  "updatedAt": null,
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください"
 },
 {
  "action": "現時点では、パスワード変更等の対応は求められていません（ログインパスワードは対象に含まれていません）。不審なメールやSMS等を受信した場合は、記載されたURLを不用意に開いたり、個人情報やパスワード等を入力したりしないでください。JFA IDを保有する全会員へ個別の連絡が順次行われています。退会者で情報削除を希望する人は、公式のお問い合わせフォームから連絡してください。",
  "attackType": "個人情報漏えい",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "cve": null,
  "cvss": null,
  "damage": "対象件数約250万件（JFA IDと連携したサービスのため、アプリを利用していないJFA ID会員も含む）。項目：すべての対象者に氏名（漢字・ローマ字）、生年月日、都道府県。KICKOFFシステム登録者は審判・指導者・監督に関する資格・登録情報（登録番号、チーム名、所属協会、ライセンス、有効期間、リフレッシュポイント獲得履歴）。アプリ利用者はJFA Passport会員証の顔写真、クーポン・クイズ・抽選結果等の利用履歴、KICKOFFの選手登録情報（登録番号、チーム名、所属協会、性別区分、国籍区分）と顔写真。クレジットカード情報、JFA IDのメールアドレス、ログインパスワードは含まれていない。実際の取得・漏えい、外部送信の痕跡、不正利用等の二次被害は未確認",
  "eventId": "manual:3cbc5eca48b725206d82d247",
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "id": "3cbc5eca48b725206d82d247a578064c3cd490ff84e6096c98586543a83c3300",
  "occurredAt": "2026-10-17",
  "organization": "日本サッカー協会（JFA）",
  "organizationReading": "にほんさっかーきょうかい",
  "publishedAt": "2026-10-18",
  "responseStatus": "公式情報の対処案内を確認",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "sourceUpdatedAt": null,
  "sources": [
   {
    "checkedAt": "2026-12-14",
    "name": "日本サッカー協会公式「【第4報】JFA公式アプリ『JFA Passport』への不正アクセスを試みる攻撃に伴う個人情報漏えいのおそれについて」（2026年12月9日）",
    "url": "https://jfa.jp/about_jfa/news/00037132/"
   }
  ],
  "state": "注意",
  "summary": "日本サッカー協会（JFA）は2026年10月17日に公式アプリ「JFA Passport」への不正なアクセスを試みる攻撃を確認し、同年12月9日の第4報で、JFA ID会員の情報約250万件について漏えいのおそれを否定できないと発表しました。実際に情報が取得・漏えいした事実は現時点でも確認されていませんが、第三者が窃取した認証情報等を用いることで、一定の条件下で会員情報を閲覧・取得できる状態にあり、閲覧・取得がなかったことを立証できなかったためです。対象にはアプリを利用していないJFA ID会員や、退会者についても可能性を完全には否定できない人が含まれます。クレジットカード情報、JFA IDのメールアドレス、ログインパスワードは含まれていません。情報が外部送信された痕跡や不正利用等の二次被害は確認されていません。アプリは安全性の確認と対策のうえ2026年10月22日に全機能を再開しています。",
  "title": "日本サッカー協会「JFA Passport」：不正アクセスを試みる攻撃でJFA ID会員情報約250万件に漏えいのおそれ",
  "translationStatus": {
   "en": {
    "action": "pending",
    "summary": "pending"
   },
   "ja": {
    "action": "original",
    "summary": "original"
   }
  },
  "translations": {
   "en": {},
   "ja": {
    "action": "現時点では、パスワード変更等の対応は求められていません（ログインパスワードは対象に含まれていません）。不審なメールやSMS等を受信した場合は、記載されたURLを不用意に開いたり、個人情報やパスワード等を入力したりしないでください。JFA IDを保有する全会員へ個別の連絡が順次行われています。退会者で情報削除を希望する人は、公式のお問い合わせフォームから連絡してください。",
    "summary": "日本サッカー協会（JFA）は2026年10月17日に公式アプリ「JFA Passport」への不正なアクセスを試みる攻撃を確認し、同年12月9日の第4報で、JFA ID会員の情報約250万件について漏えいのおそれを否定できないと発表しました。実際に情報が取得・漏えいした事実は現時点でも確認されていませんが、第三者が窃取した認証情報等を用いることで、一定の条件下で会員情報を閲覧・取得できる状態にあり、閲覧・取得がなかったことを立証できなかったためです。対象にはアプリを利用していないJFA ID会員や、退会者についても可能性を完全には否定できない人が含まれます。クレジットカード情報、JFA IDのメールアドレス、ログインパスワードは含まれていません。情報が外部送信された痕跡や不正利用等の二次被害は確認されていません。アプリは安全性の確認と対策のうえ2026年10月22日に全機能を再開しています。"
   }
  },
  "updatedAt": "2026-12-09",
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください"
 },
 {
  "action": "パスワードは含まれていないため、パスワード変更は必須ではありません。対象の方には順次個別に連絡されます。SmartNewsを装ったメール・SMS・電話に注意し、リンクは開かないでください。会社がメールや電話でパスワードを尋ねることはありません。問い合わせはSmartNewsヘルプセンターから行ってください。",
  "attackType": "個人情報漏えい",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "cve": null,
  "cvss": null,
  "damage": "SmartNewsユーザー：メールアドレス約2,600件、ハッシュ化メールアドレス約13,300件、電話番号約2,500件、氏名1件、内部ID約80,800件、ポイント残高等のアカウント情報約59,300件。メディアパートナー・コンテンツパートナー担当者：メールアドレス約2,500件、氏名874件、内部ID約1,600件。広告サービス取引先担当者：メールアドレス409件、氏名208件、内部ID約26,800件。その他取引先担当者：メールアドレス128件、氏名177件。複数の項目が併せて漏れた可能性のあるものと単体で漏れた可能性のあるものを含むため、件数を足しても人数にはならない。内部IDだけでは個人の特定やログイン、ポイント利用はできないと説明されている。パスワード・クレジットカード情報は含まれない。二次被害は未確認",
  "eventId": "manual:c0fbd2538aa3976bd491b942",
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "id": "c0fbd2538aa3976bd491b942bbadcbd0c944c2a72e0945dfc8631f6895fb6541",
  "occurredAt": "2026-10-31",
  "organization": "スマートニュース（SmartNews）",
  "organizationReading": "すまーとにゅーす",
  "publishedAt": "2026-11-06",
  "responseStatus": "公式情報の対処案内を確認",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "sourceUpdatedAt": null,
  "sources": [
   {
    "url": "https://about.smartnews.com/en/news/2630.html",
    "name": "SmartNews公式「不正アクセスによる個人情報漏えいに関するお詫びとお知らせ（第2報）」（2026年11月30日、日本語発表の英訳ページで確認）",
    "checkedAt": "2026-12-14"
   }
  ],
  "state": "注意",
  "summary": "スマートニュースは2026年11月6日に不正アクセスによる個人情報漏えいの可能性を発表し、同年11月30日の第2報で、追加の個人情報が漏えいした可能性があると公表しました。SmartNewsユーザーでは、内部ID約80,800件、ポイント残高等のアカウント情報約59,300件、ハッシュ化されたメールアドレス約13,300件、メールアドレス約2,600件、電話番号約2,500件などが対象です（第1報分を含む）。パスワードとクレジットカード情報は含まれていません。二次被害は確認されていません。",
  "title": "SmartNews：不正アクセスで内部ID約80,800件など個人情報が漏えいした可能性（第2報）",
  "translationStatus": {
   "en": {
    "action": "pending",
    "summary": "pending"
   },
   "ja": {
    "action": "original",
    "summary": "original"
   }
  },
  "translations": {
   "en": {},
   "ja": {
    "action": "パスワードは含まれていないため、パスワード変更は必須ではありません。対象の方には順次個別に連絡されます。SmartNewsを装ったメール・SMS・電話に注意し、リンクは開かないでください。会社がメールや電話でパスワードを尋ねることはありません。問い合わせはSmartNewsヘルプセンターから行ってください。",
    "summary": "スマートニュースは2026年11月6日に不正アクセスによる個人情報漏えいの可能性を発表し、同年11月30日の第2報で、追加の個人情報が漏えいした可能性があると公表しました。SmartNewsユーザーでは、内部ID約80,800件、ポイント残高等のアカウント情報約59,300件、ハッシュ化されたメールアドレス約13,300件、メールアドレス約2,600件、電話番号約2,500件などが対象です（第1報分を含む）。パスワードとクレジットカード情報は含まれていません。二次被害は確認されていません。"
   }
  },
  "updatedAt": "2026-11-30",
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください"
 },
 {
  "action": "ログインパスワード、クレジットカード情報、銀行口座情報等は含まれていないため、この件でパスワード変更は必須ではありません。漏えいの可能性がある情報にメールアドレスが含まれているため、テレビ東京や関連サービスを装った不審なメール（フィッシングメール）に注意し、心当たりのないメールを開封したり、記載されたURLへアクセスしたりしないでください。対象となる人への個別の連絡は、詳細が固まり次第「テレ東BIZ」サイト等でお知らせするとされているので、公式サイトを確認してください。登録状況の確認は「テレ東BIZ」問い合わせフォームから行ってください。",
  "attackType": "個人情報漏えい",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "cve": null,
  "cvss": null,
  "damage": "対象：「テレビ東京ID」（法人IDを除く）の登録者（「テレ東BIZ」の現会員、解約者、メルマガ会員等を含む）。メールアドレス最大628,212件（氏名およびメールアドレス最大599,807件、メールアドレスのみ最大28,405件）。これとは別のデータとして、単体では個人を特定できない（メールアドレスや氏名とは紐づかない）形で「生年月日・性別」510,318件も漏えいした可能性。ログインパスワード、クレジットカード情報、銀行口座情報等は一切含まれていない",
  "eventId": "manual:ccb20d1f072aadf20cb99d98",
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "id": "ccb20d1f072aadf20cb99d9837b270ae4e95272444dfc25540c0de3e4591affa",
  "occurredAt": "2026-11-13",
  "organization": "テレビ東京（テレ東BIZ）",
  "organizationReading": "てれびとうきょう",
  "publishedAt": "2026-11-16",
  "responseStatus": "公式情報の対処案内を確認",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "sourceUpdatedAt": null,
  "sources": [
   {
    "checkedAt": "2026-12-14",
    "name": "テレビ東京公式「【重要なお知らせ】経済動画配信サービス『テレ東BIZ』のメール配信業務等を委託している外部サービス・KARTEへの不正アクセスについて（第2報）」（2026年12月2日）",
    "url": "https://www.tv-tokyo.co.jp/kaisha/pdf/20261202_.pdf"
   },
   {
    "checkedAt": "2026-12-14",
    "name": "プレイド公式「『KARTE』への不正アクセスに関する当社調査結果と、サービス再開の見通し等のお知らせ」（2026年11月20日）",
    "url": "https://plaid.co.jp/news/20261120/"
   }
  ],
  "state": "注意",
  "summary": "テレビ東京は2026年11月16日、経済動画配信サービス「テレ東BIZ」のメール配信業務等を委託している株式会社プレイドのWEBサービス「KARTE」への不正アクセスにより、「テレ東BIZ」会員等のデータの一部が漏えいした可能性があると発表し、同年12月2日の第2報で詳細を公表しました。不正アクセスは2026年11月13日未明に発生したとプレイドが発表しています。漏えいした可能性があるのは「テレビ東京ID」（法人IDを除く）の登録者に関するメールアドレス最大628,212件で、うち氏名およびメールアドレスが最大599,807件、メールアドレスのみが最大28,405件です。登録者には「テレ東BIZ」の現会員、解約者、メルマガ会員等が含まれます。これとは別のデータとして、単体では個人を特定できない（メールアドレスや氏名とは紐づかない）形で「生年月日・性別」510,318件も漏えいした可能性があります。ログインパスワード、クレジットカード情報、銀行口座情報等は一切含まれていないとされています。",
  "title": "テレビ東京「テレ東BIZ」：委託先KARTEへの不正アクセスでメールアドレス最大約62.8万件が漏えいした可能性",
  "translationStatus": {
   "en": {
    "action": "pending",
    "summary": "pending"
   },
   "ja": {
    "action": "original",
    "summary": "original"
   }
  },
  "translations": {
   "en": {},
   "ja": {
    "action": "ログインパスワード、クレジットカード情報、銀行口座情報等は含まれていないため、この件でパスワード変更は必須ではありません。漏えいの可能性がある情報にメールアドレスが含まれているため、テレビ東京や関連サービスを装った不審なメール（フィッシングメール）に注意し、心当たりのないメールを開封したり、記載されたURLへアクセスしたりしないでください。対象となる人への個別の連絡は、詳細が固まり次第「テレ東BIZ」サイト等でお知らせするとされているので、公式サイトを確認してください。登録状況の確認は「テレ東BIZ」問い合わせフォームから行ってください。",
    "summary": "テレビ東京は2026年11月16日、経済動画配信サービス「テレ東BIZ」のメール配信業務等を委託している株式会社プレイドのWEBサービス「KARTE」への不正アクセスにより、「テレ東BIZ」会員等のデータの一部が漏えいした可能性があると発表し、同年12月2日の第2報で詳細を公表しました。不正アクセスは2026年11月13日未明に発生したとプレイドが発表しています。漏えいした可能性があるのは「テレビ東京ID」（法人IDを除く）の登録者に関するメールアドレス最大628,212件で、うち氏名およびメールアドレスが最大599,807件、メールアドレスのみが最大28,405件です。登録者には「テレ東BIZ」の現会員、解約者、メルマガ会員等が含まれます。これとは別のデータとして、単体では個人を特定できない（メールアドレスや氏名とは紐づかない）形で「生年月日・性別」510,318件も漏えいした可能性があります。ログインパスワード、クレジットカード情報、銀行口座情報等は一切含まれていないとされています。"
   }
  },
  "updatedAt": "2026-12-02",
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください"
 },
 {
  "attackType": "個人情報漏えい",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "cve": null,
  "cvss": null,
  "eventId": "manual:7edb959c60962a3bd45b442f",
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "id": "7edb959c60962a3bd45b442f960bbb3f5ea38ea5868f6249ce367051431348b0",
  "responseStatus": "公式情報の対処案内を確認",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "sourceUpdatedAt": null,
  "state": "注意",
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください",
  "title": "三井ショッピングパーク：アプリへの不正アクセスで会員情報約311万9千人が漏えい",
  "organization": "三井不動産・三井不動産商業マネジメント",
  "organizationReading": "みついふどうさん",
  "publishedAt": "2026-11-19",
  "occurredAt": "2026-11-18",
  "updatedAt": "2026-11-26",
  "summary": "三井不動産と三井不動産商業マネジメントは2026年11月19日、三井ショッピングパークアプリへの不正アクセスで、ポイント会員の情報約311万9千人が漏えいしたと発表しました。不正アクセスは2026年11月18日に確認されました。漏えいしたのは会員番号、氏名、生年月日、住所、メールアドレス、電話番号、性別です。カード情報とパスワードは含まれていません。2026年11月26日の続報では、侵入の経路と手段は特定され、アプリでの支払いやポイントの不正利用は確認されていないとしています。",
  "action": "対象の人には三井不動産商業マネジメントからメールなどで順次連絡されます。三井ショッピングパークを装った不審なメールを受け取ったら、リンクや添付ファイルを開かず、公式の窓口で確認してください。パスワードとカード情報は対象外のため、パスワード変更は必須ではありません。",
  "damage": "対象：三井ショッピングパークポイント会員 約311万9千人。項目：会員番号・氏名・生年月日・住所・メールアドレス・電話番号・性別。カード情報・パスワードは対象外。発表時点で、アプリでの支払いやポイントの不正利用や二次被害は確認されていない",
  "sources": [
   {
    "url": "https://www.mitsuifudosan.co.jp/corporate/news/2026/1126_03/download/sonota/20261126_03.pdf",
    "name": "三井不動産公式発表（2026年11月26日、初報は11月19日）",
    "checkedAt": "2026-12-14"
   }
  ],
  "translations": {
   "ja": {
    "summary": "三井不動産と三井不動産商業マネジメントは2026年11月19日、三井ショッピングパークアプリへの不正アクセスで、ポイント会員の情報約311万9千人が漏えいしたと発表しました。不正アクセスは2026年11月18日に確認されました。漏えいしたのは会員番号、氏名、生年月日、住所、メールアドレス、電話番号、性別です。カード情報とパスワードは含まれていません。2026年11月26日の続報では、侵入の経路と手段は特定され、アプリでの支払いやポイントの不正利用は確認されていないとしています。",
    "action": "対象の人には三井不動産商業マネジメントからメールなどで順次連絡されます。三井ショッピングパークを装った不審なメールを受け取ったら、リンクや添付ファイルを開かず、公式の窓口で確認してください。パスワードとカード情報は対象外のため、パスワード変更は必須ではありません。"
   },
   "en": {}
  },
  "translationStatus": {
   "ja": {
    "summary": "original",
    "action": "original"
   },
   "en": {
    "summary": "pending",
    "action": "pending"
   }
  }
 },
 {
  "attackType": "個人情報漏えい",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "cve": null,
  "cvss": null,
  "eventId": "manual:416bc871a2af80a615e53536",
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "id": "416bc871a2af80a615e535364478e367f916b82ea8939dfc8d35b3631376291b",
  "responseStatus": "公式情報の対処案内を確認",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "sourceUpdatedAt": null,
  "state": "注意",
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください",
  "title": "Vポイント：元委託先への不正アクセスでメールアドレス9,313件が漏えい",
  "organization": "Vポイントマーケティング",
  "organizationReading": "ぶいぽいんとまーけてぃんぐ",
  "publishedAt": "2026-11-20",
  "occurredAt": "2026-11-07",
  "updatedAt": null,
  "summary": "Vポイントマーケティングは2026年11月20日、元委託先のWOW WORLDへの不正アクセスで、2020年に送った「Q＆Aメール」の宛先メールアドレス9,313件が漏えいしたと発表しました。不正アクセスは2026年11月7日に起きました。名前や住所、電話番号、生年月日、パスワード、Vポイントの残高やカード情報は含まれていません。Vポイント自体のシステムへの不正アクセスもありませんでした。",
  "action": "対象の人には順次メールで個別連絡されます。Vポイントからメールでパスワードやカード番号を尋ねることはありません。不審なメールを受け取ったら、リンクや添付ファイルを開かず、公式のお問い合わせフォームから確認してください。パスワードは漏えい対象ではないため、パスワード変更は必須ではありません。",
  "damage": "対象：2020年に配信された「Q＆Aメール」の受信者。項目：メールアドレス9,313件。氏名・住所・電話番号・生年月日・パスワード・Vポイント残高・利用履歴・カード情報は対象外。発表時点で二次被害は確認されていない",
  "sources": [
   {
    "url": "https://www.vpoint.co.jp/news/20261120_2532/",
    "name": "Vポイントマーケティング公式発表（2026年11月20日）",
    "checkedAt": "2026-12-14"
   }
  ],
  "translations": {
   "ja": {
    "summary": "Vポイントマーケティングは2026年11月20日、元委託先のWOW WORLDへの不正アクセスで、2020年に送った「Q＆Aメール」の宛先メールアドレス9,313件が漏えいしたと発表しました。不正アクセスは2026年11月7日に起きました。名前や住所、電話番号、生年月日、パスワード、Vポイントの残高やカード情報は含まれていません。Vポイント自体のシステムへの不正アクセスもありませんでした。",
    "action": "対象の人には順次メールで個別連絡されます。Vポイントからメールでパスワードやカード番号を尋ねることはありません。不審なメールを受け取ったら、リンクや添付ファイルを開かず、公式のお問い合わせフォームから確認してください。パスワードは漏えい対象ではないため、パスワード変更は必須ではありません。"
   },
   "en": {}
  },
  "translationStatus": {
   "ja": {
    "summary": "original",
    "action": "original"
   },
   "en": {
    "summary": "pending",
    "action": "pending"
   }
  }
 },
 {
  "attackType": "個人情報漏えい",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "cve": null,
  "cvss": null,
  "eventId": "manual:2a6b38f89145046324dec051",
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "id": "2a6b38f89145046324dec05172211534c693532f3afb53d4905e00d39e8d032e",
  "responseStatus": "公式情報の対処案内を確認",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "sourceUpdatedAt": null,
  "state": "注意",
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください",
  "title": "マンダム：物流委託先への不正アクセスで36,671名の情報が漏えいした可能性",
  "organization": "マンダム",
  "organizationReading": "まんだむ",
  "publishedAt": "2026-11-20",
  "occurredAt": null,
  "updatedAt": null,
  "summary": "マンダムは2026年11月20日、物流を委託していたスタークス社のデータ分析ツールが不正アクセスを受け、マンダムオンラインショップのお客さま情報が漏えいした可能性が高いと発表しました。対象は2013年11月から2025年10月に注文した36,671名で、氏名や住所、電話番号、メールアドレス、生年月日、性別、注文に関する情報が含まれる可能性があります。クレジットカード番号とパスワードは含まれていません。マンダム自体のシステムへの不正アクセスではなく、オンラインショップは通常どおり利用できます。",
  "action": "対象の人には2026年11月20日から順次メールで連絡されます。マンダムや配送業者を装った不審なメールやSMS、電話に注意し、リンクや添付ファイルを開かず、個人情報を入力しないでください。マンダムからカード番号やパスワードを尋ねることはありません。パスワードは対象外のため、パスワード変更は必須ではありません。",
  "damage": "対象：2013年11月〜2025年10月にマンダムオンラインショップで注文した36,671名。項目：氏名・住所・電話番号・メールアドレス・生年月日・性別・注文に関する情報（注文日時、商品名、数量、支払方法、出荷日、金額など）。お届け先を指定した場合はお届け先の氏名・住所・電話番号も含まれる。クレジットカード番号・パスワードは対象外。発表時点で二次被害は確認されていない",
  "sources": [
   {
    "url": "https://www.mandom.co.jp/release/2026112001.html",
    "name": "マンダム公式「業務委託先への不正アクセスによるお客さま情報漏えいの可能性に関するお詫びとお知らせ」（2026年11月20日）",
    "checkedAt": "2026-12-14"
   }
  ],
  "translations": {
   "ja": {
    "summary": "マンダムは2026年11月20日、物流を委託していたスタークス社のデータ分析ツールが不正アクセスを受け、マンダムオンラインショップのお客さま情報が漏えいした可能性が高いと発表しました。対象は2013年11月から2025年10月に注文した36,671名で、氏名や住所、電話番号、メールアドレス、生年月日、性別、注文に関する情報が含まれる可能性があります。クレジットカード番号とパスワードは含まれていません。マンダム自体のシステムへの不正アクセスではなく、オンラインショップは通常どおり利用できます。",
    "action": "対象の人には2026年11月20日から順次メールで連絡されます。マンダムや配送業者を装った不審なメールやSMS、電話に注意し、リンクや添付ファイルを開かず、個人情報を入力しないでください。マンダムからカード番号やパスワードを尋ねることはありません。パスワードは対象外のため、パスワード変更は必須ではありません。"
   },
   "en": {}
  },
  "translationStatus": {
   "ja": {
    "summary": "original",
    "action": "original"
   },
   "en": {
    "summary": "pending",
    "action": "pending"
   }
  }
 },
 {
  "attackType": "個人情報漏えい",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "cve": null,
  "cvss": null,
  "eventId": "manual:8a03ae7513210d959d428724",
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "id": "8a03ae7513210d959d428724c0f812d4b1b837479465b14e1225937d52d752f1",
  "responseStatus": "公式情報の対処案内を確認",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "sourceUpdatedAt": null,
  "state": "注意",
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください",
  "title": "ヴェレダ：公式オンラインショップへの不正アクセスで個人情報198,792件とカード情報45,689件が漏えいした可能性",
  "organization": "ヴェレダ・ジャパン",
  "organizationReading": "ゔぇれだじゃぱん",
  "publishedAt": "2026-11-24",
  "occurredAt": null,
  "updatedAt": null,
  "summary": "ヴェレダ・ジャパンは2026年11月24日、ヴェレダ公式オンラインショップがシステムの弱点を突いた不正アクセスで改ざんされ、個人情報198,792件とクレジットカード情報45,689件が漏えいした可能性があると発表しました。対象は2021年10月1日から2026年6月30日に公式オンラインショップを利用した人です。カード情報には、カード名義、番号、有効期限、セキュリティコードが含まれます。警視庁からの連絡で2026年6月30日に分かり、カード決済は停止され、サイトも一時停止されました。",
  "action": "カードの利用明細に身に覚えのない請求がないか確認し、あればカード裏面のカード会社へ連絡してください。カードの差し替えを希望する場合、再発行手数料を利用者が負担しないよう会社がカード会社へ依頼しています。ヴェレダや配送業者、カード会社を装った不審な連絡のリンクや添付ファイルは開かず、カード情報やパスワードを入力しないでください。対象の人にはメールで連絡され、届かない人には郵送されます。",
  "damage": "個人情報の対象：2021年10月1日〜2026年6月30日の会員（退会者を含む）、会員登録なしの注文者、配送先の198,792件。項目：氏名・住所・メールアドレス・電話番号・性別・誕生日、配送先の氏名・住所・電話番号（登録状況により異なる）。カード情報の対象：同期間にカード決済した45,689名。項目：カード名義・カード番号・有効期限・セキュリティコード。直営店の店頭決済は別システムで対象外。発表時点で不正利用が確認されたとの記載はない",
  "sources": [
   {
    "url": "https://weleda-notice-static-apne1.s3.ap-northeast-1.amazonaws.com/news/20261116.html",
    "name": "ヴェレダ・ジャパン公式「弊社が運営する「ヴェレダ 公式オンラインショップ」への不正アクセスによる情報漏えいに関するお詫びとお知らせ」（2026年11月24日）",
    "checkedAt": "2026-12-14"
   }
  ],
  "translations": {
   "ja": {
    "summary": "ヴェレダ・ジャパンは2026年11月24日、ヴェレダ公式オンラインショップがシステムの弱点を突いた不正アクセスで改ざんされ、個人情報198,792件とクレジットカード情報45,689件が漏えいした可能性があると発表しました。対象は2021年10月1日から2026年6月30日に公式オンラインショップを利用した人です。カード情報には、カード名義、番号、有効期限、セキュリティコードが含まれます。警視庁からの連絡で2026年6月30日に分かり、カード決済は停止され、サイトも一時停止されました。",
    "action": "カードの利用明細に身に覚えのない請求がないか確認し、あればカード裏面のカード会社へ連絡してください。カードの差し替えを希望する場合、再発行手数料を利用者が負担しないよう会社がカード会社へ依頼しています。ヴェレダや配送業者、カード会社を装った不審な連絡のリンクや添付ファイルは開かず、カード情報やパスワードを入力しないでください。対象の人にはメールで連絡され、届かない人には郵送されます。"
   },
   "en": {}
  },
  "translationStatus": {
   "ja": {
    "summary": "original",
    "action": "original"
   },
   "en": {
    "summary": "pending",
    "action": "pending"
   }
  }
 },
 {
  "attackType": "個人情報漏えい",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "cve": null,
  "cvss": null,
  "eventId": "manual:e1076619d4e7f3b96f38e6e2",
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "id": "e1076619d4e7f3b96f38e6e23a4ab94927cd5ca3fa3780435f3ca5cd1e47feed",
  "responseStatus": "公式情報の対処案内を確認",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "sourceUpdatedAt": null,
  "state": "注意",
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください",
  "title": "京王電鉄：ランサムウェア攻撃で個人情報の漏えいを確認、可能性のある対象は約1,063万人など",
  "organization": "京王電鉄",
  "organizationReading": "けいおうでんてつ",
  "publishedAt": "2026-11-24",
  "occurredAt": "2026-09-26",
  "updatedAt": null,
  "summary": "京王電鉄は2026年11月24日、2026年9月26日に確認したランサムウェア攻撃で、京王グループの個人情報が漏えいしたと発表しました。漏えいが確認されたのは、賃貸入居者など約150人、採用応募者約160人、従業員など約12,000人です。このほか、お客さまや取引先など約1,063万人、採用応募者約36万人、従業員など約7.7万人については漏えいした可能性があります。件数には重複が含まれるため、単純に足し合わせることはできません。",
  "action": "京王グループからメールや電話でカード番号やパスワードを尋ねることはありません。不審な連絡を受け取ったら、リンクや添付ファイルを開かず、公式の問い合わせ窓口で確認してください。京王のカードやホテルのカードを使った覚えのある人は、カードの利用明細に身に覚えのない請求がないか確認し、あればカード会社へ連絡してください。パスワードが漏えい対象に含まれるとは発表されていないため、パスワード変更は必須ではありません。",
  "damage": "漏えいを確認：賃貸入居者など約150人（氏名・住所）、採用応募者約160人（氏名・住所・電話番号・応募書類）、従業員・退職者・家族約12,000人（氏名・人事情報）。漏えいの可能性：お客さま・取引先など約1,063万人、採用応募者約36万人、従業員など約7.7万人（重複含む）。可能性の項目には氏名・住所・電話番号・メールアドレス・マイナンバー、パスポートの写しや番号、カード番号、本人確認書類が含まれ、人により異なる。マイナンバーカードの写し6件、パスポートの写し約160万件など、カード番号は京王百貨店専用京王クレジットカード約20,000件など。発表時点で二次被害は確認されていない",
  "sources": [
   {
    "url": "https://www.keio.co.jp/news/update/news_release/news_release2026/pdf/nr20261124_newsrelease.pdf",
    "name": "京王電鉄公式発表（2026年11月24日）",
    "checkedAt": "2026-12-14"
   }
  ],
  "translations": {
   "ja": {
    "summary": "京王電鉄は2026年11月24日、2026年9月26日に確認したランサムウェア攻撃で、京王グループの個人情報が漏えいしたと発表しました。漏えいが確認されたのは、賃貸入居者など約150人、採用応募者約160人、従業員など約12,000人です。このほか、お客さまや取引先など約1,063万人、採用応募者約36万人、従業員など約7.7万人については漏えいした可能性があります。件数には重複が含まれるため、単純に足し合わせることはできません。",
    "action": "京王グループからメールや電話でカード番号やパスワードを尋ねることはありません。不審な連絡を受け取ったら、リンクや添付ファイルを開かず、公式の問い合わせ窓口で確認してください。京王のカードやホテルのカードを使った覚えのある人は、カードの利用明細に身に覚えのない請求がないか確認し、あればカード会社へ連絡してください。パスワードが漏えい対象に含まれるとは発表されていないため、パスワード変更は必須ではありません。"
   },
   "en": {}
  },
  "translationStatus": {
   "ja": {
    "summary": "original",
    "action": "original"
   },
   "en": {
    "summary": "pending",
    "action": "pending"
   }
  }
 },
 {
  "attackType": "個人情報漏えい",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "cve": null,
  "cvss": null,
  "eventId": "manual:872fc9f7cc188cff3b9a721c",
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "id": "872fc9f7cc188cff3b9a721c61cecba18df0d8587634f96eab3c2646fa67b88f",
  "responseStatus": "公式情報の対処案内を確認",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "sourceUpdatedAt": null,
  "state": "注意",
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください",
  "title": "サツドラ：委託先の設定ミスでLINE登録者229,026件の情報が公開状態に",
  "organization": "サッポロドラッグストアー",
  "organizationReading": "さっぽろどらっぐすとあー",
  "publishedAt": "2026-11-25",
  "occurredAt": "2025-07-16",
  "updatedAt": null,
  "summary": "サッポロドラッグストアーは2026年11月25日、アプリの開発・運用を委託していたサイバーエージェントが、個人情報を含むファイルを誤って外から見られる状態のクラウド保管場所に置いていたため、229,026件のアカウント情報が流出したと発表しました。サイバー攻撃ではなく、本番システムからの流出でもありません。公開状態は2025年7月16日から2026年11月18日まで続き、第三者による取得が9回確認されています。記録が残っていない期間の取得は否定できません。",
  "action": "EZOCA番号だけではポイントを使えないため、PIN番号を他人に教えないでください。サツドラからのメールにURLや添付ファイルは含まれません。不審なメールを受け取ったら開かず、公式の窓口で確認してください。パスワードやカード情報は対象外のため、パスワード変更は必須ではありません。",
  "damage": "対象：2023年6月1日〜2025年7月15日にサツドラのLINE公式アカウントを友だち登録した人の一部、229,026件（アカウント数）。項目：メールアドレス・性別・生年月日・名（ファーストネーム）・EZOCA番号・店舗での購入金額の合計・アプリの利用情報（人により一部なし）。姓・住所・電話番号・EZOCAのPIN番号・カード情報・パスワードは対象外。公開期間は2025年7月16日2時10分〜2026年11月18日15時40分。発表時点で二次被害は確認されていない",
  "sources": [
   {
    "url": "https://satudora.co.jp/news/ps_information_1125",
    "name": "サッポロドラッグストアー公式発表（2026年11月25日）",
    "checkedAt": "2026-12-14"
   }
  ],
  "translations": {
   "ja": {
    "summary": "サッポロドラッグストアーは2026年11月25日、アプリの開発・運用を委託していたサイバーエージェントが、個人情報を含むファイルを誤って外から見られる状態のクラウド保管場所に置いていたため、229,026件のアカウント情報が流出したと発表しました。サイバー攻撃ではなく、本番システムからの流出でもありません。公開状態は2025年7月16日から2026年11月18日まで続き、第三者による取得が9回確認されています。記録が残っていない期間の取得は否定できません。",
    "action": "EZOCA番号だけではポイントを使えないため、PIN番号を他人に教えないでください。サツドラからのメールにURLや添付ファイルは含まれません。不審なメールを受け取ったら開かず、公式の窓口で確認してください。パスワードやカード情報は対象外のため、パスワード変更は必須ではありません。"
   },
   "en": {}
  },
  "translationStatus": {
   "ja": {
    "summary": "original",
    "action": "original"
   },
   "en": {
    "summary": "pending",
    "action": "pending"
   }
  }
 },
 {
  "action": "パスワードの漏えいは確認されていないため、パスワード変更は必須ではありません。ただしユーザIDは漏えい項目に含まれます。バリューHRや所属の企業・健康保険組合、健診機関等を装ったメール・SMS・電話のリンクを開いたり、添付ファイルを開いたり、個人情報やID・パスワードを入力したりしないでください。対象かどうかや健診予約の扱いは、勤務先や健康保険組合の公式の窓口で確認してください。対象となった利用団体には個別に連絡し、対象者への通知も利用団体と連携して進められています。",
  "attackType": "個人情報漏えい",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "cve": null,
  "cvss": null,
  "damage": "漏えい対象者数128,926名。項目：予約者情報（従業員番号、保険証記号、保険証番号、ユーザID、氏名、性別、続柄、生年月日、住所、電話番号、メールアドレス）、所属情報（団体名、事業所、所属）、健診予約情報（受診予定日、申込日、医療機関名、健診コース名）。健診結果情報等の要配慮個人情報、パスワード、クレジットカード情報の漏えいは未確認。本件に起因する二次被害は現時点で未確認",
  "eventId": "manual:1bb26bfe6578de7cfdf0b7d4",
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "id": "1bb26bfe6578de7cfdf0b7d4db63ab7ea661ded5666c7a1e768d7c0d58047160",
  "occurredAt": "2026-11-21",
  "organization": "バリューHR",
  "organizationReading": "ばりゅーえいちあーる",
  "publishedAt": "2026-11-25",
  "responseStatus": "公式情報の対処案内を確認",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "sourceUpdatedAt": null,
  "sources": [
   {
    "checkedAt": "2026-12-14",
    "name": "バリューHR公式「不正アクセスによる個人情報漏えいに関するお詫びとお知らせ（第2報）」（2026年12月4日）",
    "url": "https://www.valuehr.com/news/news_20261204.html"
   },
   {
    "checkedAt": "2026-12-14",
    "name": "バリューHR公式「当社サービスに対する不正アクセスに関するお知らせ」（2026年11月25日）",
    "url": "https://www.valuehr.com/news/news_20261125.html"
   }
  ],
  "state": "注意",
  "summary": "バリューHRは2026年11月25日に「バリューカフェテリア®システム」の健診予約システム管理者版への不正アクセスを発表し、同年12月4日の第2報で、個人情報を含む健診予約情報128,926名分の漏えいを確認したと公表しました。2026年11月21日に不正アクセスを検知して遮断し、調査の結果、管理者版の一部機能の脆弱性が利用されたことが判明しました。健診結果情報等の要配慮個人情報、パスワード、クレジットカード情報の漏えいは確認されておらず、本件に起因する二次被害も現時点で確認されていません。健診予約システム管理者版の利用停止は継続中で、他サービスは通常どおり稼働しています。",
  "title": "バリューHR：健診予約システムへの不正アクセスで128,926名分の健診予約情報が漏えい",
  "translationStatus": {
   "en": {
    "action": "pending",
    "summary": "pending"
   },
   "ja": {
    "action": "original",
    "summary": "original"
   }
  },
  "translations": {
   "en": {},
   "ja": {
    "action": "パスワードの漏えいは確認されていないため、パスワード変更は必須ではありません。ただしユーザIDは漏えい項目に含まれます。バリューHRや所属の企業・健康保険組合、健診機関等を装ったメール・SMS・電話のリンクを開いたり、添付ファイルを開いたり、個人情報やID・パスワードを入力したりしないでください。対象かどうかや健診予約の扱いは、勤務先や健康保険組合の公式の窓口で確認してください。対象となった利用団体には個別に連絡し、対象者への通知も利用団体と連携して進められています。",
    "summary": "バリューHRは2026年11月25日に「バリューカフェテリア®システム」の健診予約システム管理者版への不正アクセスを発表し、同年12月4日の第2報で、個人情報を含む健診予約情報128,926名分の漏えいを確認したと公表しました。2026年11月21日に不正アクセスを検知して遮断し、調査の結果、管理者版の一部機能の脆弱性が利用されたことが判明しました。健診結果情報等の要配慮個人情報、パスワード、クレジットカード情報の漏えいは確認されておらず、本件に起因する二次被害も現時点で確認されていません。健診予約システム管理者版の利用停止は継続中で、他サービスは通常どおり稼働しています。"
   }
  },
  "updatedAt": "2026-12-04",
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください"
 },
 {
  "attackType": "個人情報漏えい",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "cve": null,
  "cvss": null,
  "eventId": "manual:ba6534bb46351f93ed616a75",
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "id": "ba6534bb46351f93ed616a756be82e9419cee6099b4a796de1b3654e65f2de9c",
  "responseStatus": "公式情報の対処案内を確認",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "sourceUpdatedAt": null,
  "state": "注意",
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください",
  "title": "パルシステム：委託先サービスへの不正アクセスで会員番号など1,997,972件が漏えい",
  "organization": "パルシステム生活協同組合連合会",
  "organizationReading": "ぱるしすてむ",
  "publishedAt": "2026-11-25",
  "occurredAt": "2026-11-13",
  "updatedAt": "2026-11-30",
  "summary": "パルシステムは2026年11月25日、委託先プラィドのKARTEサービスへの不正アクセスで、組合員の情報1,997,972件が漏えいしたと発表しました。漏えいしたのは会員番号と、配送センター名や生まれた月、性別、ニックネームなどの付随情報です。氏名や住所、電話番号、メールアドレス、カード情報、銀行口座、ログインパスワードは含まれていません。会社は、漏えいした情報だけでは個人を特定できず、利用者の対応は不要としています。",
  "action": "パルシステムは利用者の対応は不要としています。パスワードやカード情報は対象外のため、パスワード変更は必須ではありません。対象の人には2026年11月25日にメールで連絡されています。パルシステムを装った不審なメールを受け取ったら、リンクや添付ファイルを開かず、公式の窓口で確認してください。",
  "damage": "対象：一部の組合員（休止中を含む）とおためし宅配の利用者。合計1,997,972件（会員番号のみ4件、付随情報のみ1,985,384件、会員番号と付随情報12,584件）。付随情報は配送センター名・生まれた月・性別・ニックネーム（設定した場合）。氏名・住所・電話番号・メールアドレス・カード情報・銀行口座・ログインパスワードは対象外",
  "sources": [
   {
    "url": "https://information.pal-system.co.jp/press/20261125-incident/",
    "name": "パルシステム公式発表（2026年11月25日、11月30日更新）",
    "checkedAt": "2026-12-14"
   }
  ],
  "translations": {
   "ja": {
    "summary": "パルシステムは2026年11月25日、委託先プラィドのKARTEサービスへの不正アクセスで、組合員の情報1,997,972件が漏えいしたと発表しました。漏えいしたのは会員番号と、配送センター名や生まれた月、性別、ニックネームなどの付随情報です。氏名や住所、電話番号、メールアドレス、カード情報、銀行口座、ログインパスワードは含まれていません。会社は、漏えいした情報だけでは個人を特定できず、利用者の対応は不要としています。",
    "action": "パルシステムは利用者の対応は不要としています。パスワードやカード情報は対象外のため、パスワード変更は必須ではありません。対象の人には2026年11月25日にメールで連絡されています。パルシステムを装った不審なメールを受け取ったら、リンクや添付ファイルを開かず、公式の窓口で確認してください。"
   },
   "en": {}
  },
  "translationStatus": {
   "ja": {
    "summary": "original",
    "action": "original"
   },
   "en": {
    "summary": "pending",
    "action": "pending"
   }
  }
 },
 {
  "attackType": "個人情報漏えい",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "cve": null,
  "cvss": null,
  "eventId": "manual:4dee261c4fac87795eb25024",
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "id": "4dee261c4fac87795eb2502495228643b8b335e94dbfcbd41aab582c7bd70ae0",
  "responseStatus": "公式情報の対処案内を確認",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "sourceUpdatedAt": null,
  "state": "注意",
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください",
  "title": "みずほ銀行：委託先サービスへの不正アクセスで顧客管理番号最大33,224件が漏えい",
  "organization": "みずほ銀行",
  "organizationReading": "みずほぎんこう",
  "publishedAt": "2026-11-26",
  "occurredAt": null,
  "updatedAt": null,
  "summary": "みずほ銀行は2026年11月26日、案内の表示やメール配信に使っていた委託先プラィドのKARTEサービスへの不正アクセスで、銀行内部の顧客管理番号が最大33,224件漏えいしたと発表しました。2026年11月25日に漏えいを確認しました。この番号はインターネットバンキングのログイン番号ではありません。氏名や住所、電話番号、メールアドレス、口座の暗証番号、ログインIDやパスワードは含まれていません。漏えいした番号はすでに無効化されています。",
  "action": "利用者の資産や取引への影響は確認されていません。パスワードや暗証番号は対象外のため、パスワード変更は必須ではありません。対象の人には順次連絡されます。みずほ銀行を装った不審なメールやSMSを受け取ったら、リンクを開かず、公式の窓口で確認してください。",
  "damage": "対象：顧客管理番号 最大33,224件。インターネットバンキングのログイン番号ではない。氏名・住所・電話番号・メールアドレス・口座の暗証番号・インターネットバンキングのログインID・パスワードは対象外。個人を特定したり連絡したりできる情報は含まれていない。漏えいした番号は無効化済み",
  "sources": [
   {
    "url": "https://www.mizuhobank.co.jp/release/pdf/20261126release_jp.pdf",
    "name": "みずほ銀行公式発表（2026年11月26日）",
    "checkedAt": "2026-12-14"
   }
  ],
  "translations": {
   "ja": {
    "summary": "みずほ銀行は2026年11月26日、案内の表示やメール配信に使っていた委託先プラィドのKARTEサービスへの不正アクセスで、銀行内部の顧客管理番号が最大33,224件漏えいしたと発表しました。2026年11月25日に漏えいを確認しました。この番号はインターネットバンキングのログイン番号ではありません。氏名や住所、電話番号、メールアドレス、口座の暗証番号、ログインIDやパスワードは含まれていません。漏えいした番号はすでに無効化されています。",
    "action": "利用者の資産や取引への影響は確認されていません。パスワードや暗証番号は対象外のため、パスワード変更は必須ではありません。対象の人には順次連絡されます。みずほ銀行を装った不審なメールやSMSを受け取ったら、リンクを開かず、公式の窓口で確認してください。"
   },
   "en": {}
  },
  "translationStatus": {
   "ja": {
    "summary": "original",
    "action": "original"
   },
   "en": {
    "summary": "pending",
    "action": "pending"
   }
  }
 },
 {
  "action": "漏えいしたパスワードは会社側で変更済みで、変更前のパスワードではログインできません。ただし、変更前のパスワード（初期パスワードやBasic認証のパスワード）と同じものを他のサービスでも使っている人は、そのサービスのパスワードを速やかに変更してください。対象の方には登録メールアドレスへ個別に連絡されています。ロリポップ！を名乗る不審なメール・SMS・電話に注意し、リンクや添付ファイルは開かないでください。会社からパスワードやクレジットカード情報を尋ねることはありません。",
  "attackType": "個人情報漏えい",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "cve": null,
  "cvss": null,
  "damage": "対象サービス：ロリポップ！レンタルサーバー、ロリポップ！デプロイナウ、ロリポップ！AIホームページ、ロリポップ！AIエージェントクラウド。対象件数：516,564件。漏えいが確認されている情報：氏名・郵便番号・都道府県（市区町村以下の住所は含まない）・メールアドレス・生年月日（2014年8月以前に契約した方、またはムームードメイン経由で契約した方が対象）。一部のお客様で漏えいが確認されている情報：会社が仮設定したFTP・WebDAVパスワード（8,322件）、ムームードメイン経由申込時のユーザー専用ページ初期ログインパスワード（4,170件）、アクセス制限機能のBasic認証ID・パスワード（105,608件）。クレジットカード情報・銀行口座情報は含まれない。不正利用・二次被害は現時点で未確認",
  "eventId": "manual:40060444140908094fe443a6",
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "id": "40060444140908094fe443a67668df0d00364ae868ffa80228340bd1072489d1",
  "occurredAt": "2026-11-24",
  "organization": "GMOペパボ（ロリポップ！レンタルサーバー）",
  "organizationReading": "じーえむおーぺぱぼ",
  "publishedAt": "2026-11-27",
  "responseStatus": "公式情報の対処案内を確認",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "sourceUpdatedAt": null,
  "sources": [
   {
    "url": "https://lolipop.jp/info/news/8279/",
    "name": "ロリポップ！公式「「ロリポップ！レンタルサーバー」および関連サービスに対する不正アクセスによるお客様情報の漏えいについて」（2026年11月27日）",
    "checkedAt": "2026-12-14"
   }
  ],
  "state": "注意",
  "summary": "GMOペパボは2026年11月27日、「ロリポップ！レンタルサーバー」および関連サービスへの第三者による不正アクセスで、お客様情報が漏えいしたと発表しました。対象は516,564件で、氏名・郵便番号・都道府県・メールアドレス・生年月日（一部の方）の漏えいが確認されています。一部の方では、会社が仮設定した初期パスワードや、アクセス制限機能で設定されたBasic認証のID・パスワードも漏えいが確認されています。クレジットカード情報と銀行口座情報は含まれていません。漏えいしたパスワードは11月25日に会社側で変更（無効化）済みです。",
  "title": "ロリポップ！：不正アクセスでお客様情報516,564件が漏えい",
  "translationStatus": {
   "en": {
    "action": "pending",
    "summary": "pending"
   },
   "ja": {
    "action": "original",
    "summary": "original"
   }
  },
  "translations": {
   "en": {},
   "ja": {
    "action": "漏えいしたパスワードは会社側で変更済みで、変更前のパスワードではログインできません。ただし、変更前のパスワード（初期パスワードやBasic認証のパスワード）と同じものを他のサービスでも使っている人は、そのサービスのパスワードを速やかに変更してください。対象の方には登録メールアドレスへ個別に連絡されています。ロリポップ！を名乗る不審なメール・SMS・電話に注意し、リンクや添付ファイルは開かないでください。会社からパスワードやクレジットカード情報を尋ねることはありません。",
    "summary": "GMOペパボは2026年11月27日、「ロリポップ！レンタルサーバー」および関連サービスへの第三者による不正アクセスで、お客様情報が漏えいしたと発表しました。対象は516,564件で、氏名・郵便番号・都道府県・メールアドレス・生年月日（一部の方）の漏えいが確認されています。一部の方では、会社が仮設定した初期パスワードや、アクセス制限機能で設定されたBasic認証のID・パスワードも漏えいが確認されています。クレジットカード情報と銀行口座情報は含まれていません。漏えいしたパスワードは11月25日に会社側で変更（無効化）済みです。"
   }
  },
  "updatedAt": null,
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください"
 },
 {
  "action": "パスワード変更などの対応は案内されていません。2024年6月から2026年7月の間に沖縄総合事務局の職員とメールのやり取りをした方は、不審な電話やメールに注意してください。連絡先を確認できる方には順次個別に通知されます。不安な点は総務部情報システム管理課（098-866-0050）へ問い合わせてください。",
  "attackType": "個人情報漏えい",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "cve": null,
  "cvss": null,
  "damage": "対象：15アカウントで2024年6月〜2026年7月に送受信されたメール68,091件に含まれていた個人情報。氏名7,900件、所属・役職1,432件、メールアドレス9,567件（うち勤務先以外193件）、電話番号1,343件、住所107件（うち勤務先以外31件）。要配慮個人情報・クレジットカード情報は含まれない。具体的な被害は現時点で未確認",
  "eventId": "manual:60b791e8f2687e44e2575035",
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "id": "60b791e8f2687e44e257503543205d5bd4c2c03ae0f3f3794a21bb045bbc94b1",
  "occurredAt": null,
  "organization": "内閣府 沖縄総合事務局",
  "organizationReading": "ないかくふ おきなわそうごうじむきょく",
  "publishedAt": "2026-11-27",
  "responseStatus": "公式情報の対処案内を確認",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "sourceUpdatedAt": null,
  "sources": [
   {
    "url": "https://www.ogb.go.jp/-/media/Files/OGB/Soumu/sintyaku/R81127.pdf",
    "name": "内閣府 沖縄総合事務局「不正アクセスによる個人情報漏えいの可能性について」（2026年11月27日）",
    "checkedAt": "2026-12-14"
   }
  ],
  "state": "注意",
  "summary": "内閣府 沖縄総合事務局は2026年11月27日、クラウドで利用するMicrosoft 365の認証情報が第三者に不正利用され、メールボックスに不正アクセスされたことで、個人情報が漏えいしたおそれがあると発表しました。対象は15アカウントで2024年6月から2026年7月までに送受信されたメール68,091件に含まれていた個人情報です。要配慮個人情報やクレジットカード情報は含まれていません。現時点で具体的な被害は確認されていません。",
  "title": "内閣府 沖縄総合事務局：Microsoft 365への不正アクセスでメール68,091件の個人情報が漏えいしたおそれ",
  "translationStatus": {
   "en": {
    "action": "pending",
    "summary": "pending"
   },
   "ja": {
    "action": "original",
    "summary": "original"
   }
  },
  "translations": {
   "en": {},
   "ja": {
    "action": "パスワード変更などの対応は案内されていません。2024年6月から2026年7月の間に沖縄総合事務局の職員とメールのやり取りをした方は、不審な電話やメールに注意してください。連絡先を確認できる方には順次個別に通知されます。不安な点は総務部情報システム管理課（098-866-0050）へ問い合わせてください。",
    "summary": "内閣府 沖縄総合事務局は2026年11月27日、クラウドで利用するMicrosoft 365の認証情報が第三者に不正利用され、メールボックスに不正アクセスされたことで、個人情報が漏えいしたおそれがあると発表しました。対象は15アカウントで2024年6月から2026年7月までに送受信されたメール68,091件に含まれていた個人情報です。要配慮個人情報やクレジットカード情報は含まれていません。現時点で具体的な被害は確認されていません。"
   }
  },
  "updatedAt": null,
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください"
 },
 {
  "action": "予約サービスのパスワードは漏えいしていないため、パスワード変更は必須ではありません。ただし、他のサービスと同じパスワードを使い回している場合は、予約サービスのパスワード変更と二段階認証の有効化が案内されています。漏えいしたメールアドレス宛てに日本秘湯を守る会や宿泊施設を装った不審なメールが届くおそれがあるため、リンクや添付ファイルは開かず、ログインは公式サイトを自分で開いて行ってください。当会がメールでパスワードやクレジットカード番号を尋ねることはありません。",
  "attackType": "個人情報漏えい",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "cve": null,
  "cvss": null,
  "damage": "対象：2026年7月24日または8月28日に配信したキャンペーンメール（件名「3部会合同 夏の謝恩キャンペーン」）の配信先。件数：182,361件（メールアドレス数）。漏えいした情報：メールアドレスのみ。メール本文、予約サービス登録情報（名前・住所・パスワード・クレジットカード情報等）は含まれない。現時点で被害の報告なし",
  "eventId": "manual:c29dbee2c2644c99706ada20",
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "id": "c29dbee2c2644c99706ada20af7517809c57c58880d88d24cf0ae2fc4d208f6b",
  "occurredAt": "2026-10-28",
  "organization": "日本秘湯を守る会",
  "organizationReading": "にほんひとうをまもるかい",
  "publishedAt": "2026-11-27",
  "responseStatus": "公式情報の対処案内を確認",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "sourceUpdatedAt": null,
  "sources": [
   {
    "url": "https://www.hitou.or.jp/static/security_incident_20261127",
    "name": "日本秘湯を守る会公式「【重要】アララ株式会社への不正アクセスに伴うメールアドレス漏洩に関するお詫びとお知らせ」（2026年11月27日）",
    "checkedAt": "2026-12-14"
   }
  ],
  "state": "注意",
  "summary": "日本秘湯を守る会は2026年11月27日、キャンペーンメールの配信に利用していたアララ株式会社の配信サービスへの不正アクセスで、配信先のメールアドレス182,361件が漏えいしたことを確認したと発表しました。対象は2026年7月24日または8月28日に配信したキャンペーンメールの配信先で、漏えいしたのはメールアドレスのみです。名前・住所・パスワード・クレジットカード情報は含まれていません。予約サービスから届く予約通知などのメールに関する情報も漏えいしていません。",
  "title": "日本秘湯を守る会：委託先への不正アクセスでメールアドレス182,361件が漏えい",
  "translationStatus": {
   "en": {
    "action": "pending",
    "summary": "pending"
   },
   "ja": {
    "action": "original",
    "summary": "original"
   }
  },
  "translations": {
   "en": {},
   "ja": {
    "action": "予約サービスのパスワードは漏えいしていないため、パスワード変更は必須ではありません。ただし、他のサービスと同じパスワードを使い回している場合は、予約サービスのパスワード変更と二段階認証の有効化が案内されています。漏えいしたメールアドレス宛てに日本秘湯を守る会や宿泊施設を装った不審なメールが届くおそれがあるため、リンクや添付ファイルは開かず、ログインは公式サイトを自分で開いて行ってください。当会がメールでパスワードやクレジットカード番号を尋ねることはありません。",
    "summary": "日本秘湯を守る会は2026年11月27日、キャンペーンメールの配信に利用していたアララ株式会社の配信サービスへの不正アクセスで、配信先のメールアドレス182,361件が漏えいしたことを確認したと発表しました。対象は2026年7月24日または8月28日に配信したキャンペーンメールの配信先で、漏えいしたのはメールアドレスのみです。名前・住所・パスワード・クレジットカード情報は含まれていません。予約サービスから届く予約通知などのメールに関する情報も漏えいしていません。"
   }
  },
  "updatedAt": "2026-11-29",
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください"
 },
 {
  "action": "パスワードは漏えいの対象に含まれていないため、パスワード変更は必須ではありません。フェリシモを装った不審なメールや心当たりのない連絡が届いた場合は、URLのクリックや添付ファイルの開封、個人情報の入力をせずに削除してください。2005年から2008年の対象サービスを利用した方は、念のためカードの利用明細を確認し、身に覚えのない請求があればカード会社へ問い合わせてください。問い合わせは専用窓口（0120-055-820）で受け付けています。",
  "attackType": "個人情報漏えい",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "cve": null,
  "cvss": null,
  "damage": "対象期間：2026年11月23日0時頃〜11月24日16時頃。メール配信対象者（2026年11月17日〜11月30日）：メールアドレス最大1,662,210件。「@Bookport」（2005〜2008年）：最大6,818件、氏名・住所・電話番号・メールアドレス・生年月日、クレジットカード情報（暗号化された番号・有効期限、最大1,014件）、ギフト配送先情報（最大197件）。「サマーギフトウェブ」「フェリシモ夏のギフト」（2005年）：最大660件、氏名・住所・電話番号・メールアドレス・生年月日、クレジットカード情報（暗号化されていない番号・有効期限、最大135件）。対象カードはいずれも有効期限切れでセキュリティコードは含まない。協力会社従業員・当社従業員：氏名・従業員番号、最大2,664件。現在のウェブサイトのクレジットカード情報は対象外。二次被害は未確認",
  "eventId": "manual:4b056ce33e1c2267b8892967",
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "id": "4b056ce33e1c2267b8892967434ae12f623fcf14090e5a7a1d83276582bcda4b",
  "occurredAt": "2026-11-23",
  "organization": "フェリシモ",
  "organizationReading": "ふぇりしも",
  "publishedAt": "2026-11-28",
  "responseStatus": "公式情報の対処案内を確認",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "sourceUpdatedAt": null,
  "sources": [
   {
    "url": "https://www.felissimo.co.jp/company/contents/press/news/hotline261128/",
    "name": "フェリシモ公式「当社システムへの不正アクセスによる個人情報漏えいのおそれに関するお詫びとお知らせ」（2026年11月28日）",
    "checkedAt": "2026-12-14"
   }
  ],
  "state": "注意",
  "summary": "フェリシモは2026年11月28日、メール配信および過去に実施していたウェブサービスに関連するシステムへの不正アクセスで、個人情報が漏えいしたおそれがあると発表しました。2026年11月17日から11月30日までにメール配信の対象となっていた方のメールアドレス最大1,662,210件のほか、2005年から2008年に実施していた旧サービスの利用者情報なども対象です。件数は調査により変動する可能性があります。現在のフェリシモウェブサイトで使ったクレジットカード情報は、会社が保持していないため対象外です。不正利用などの二次被害は確認されていません。",
  "title": "フェリシモ：不正アクセスでメールアドレス最大1,662,210件など個人情報が漏えいしたおそれ",
  "translationStatus": {
   "en": {
    "action": "pending",
    "summary": "pending"
   },
   "ja": {
    "action": "original",
    "summary": "original"
   }
  },
  "translations": {
   "en": {},
   "ja": {
    "action": "パスワードは漏えいの対象に含まれていないため、パスワード変更は必須ではありません。フェリシモを装った不審なメールや心当たりのない連絡が届いた場合は、URLのクリックや添付ファイルの開封、個人情報の入力をせずに削除してください。2005年から2008年の対象サービスを利用した方は、念のためカードの利用明細を確認し、身に覚えのない請求があればカード会社へ問い合わせてください。問い合わせは専用窓口（0120-055-820）で受け付けています。",
    "summary": "フェリシモは2026年11月28日、メール配信および過去に実施していたウェブサービスに関連するシステムへの不正アクセスで、個人情報が漏えいしたおそれがあると発表しました。2026年11月17日から11月30日までにメール配信の対象となっていた方のメールアドレス最大1,662,210件のほか、2005年から2008年に実施していた旧サービスの利用者情報なども対象です。件数は調査により変動する可能性があります。現在のフェリシモウェブサイトで使ったクレジットカード情報は、会社が保持していないため対象外です。不正利用などの二次被害は確認されていません。"
   }
  },
  "updatedAt": null,
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください"
 },
 {
  "action": "パスワードの変更は案内されていません。対象のうちメールDMに登録している方には、12月2日から3日にかけて、送信元 info.service@nhkcul.co.jp から個別メールが送られています。NHK文化センターを名乗る不審な電話・メール・メッセージ・郵便物を受け取った場合は、個人情報を伝えたり、リンクを開いたりしないでください。問い合わせは専用アドレス（privacy@nhkcul.co.jp）で受け付けています。新たな事実は公式ホームページや公式Xで知らされます。",
  "attackType": "個人情報漏えい",
  "confirmation": "公式一次情報を確認（2026年11月29日第1報・12月2日第2報、2026-12-14に公式ページを直接確認）。一般向け選定条件を満たす記事",
  "cve": null,
  "cvss": null,
  "damage": "対象：過去5年間に窓口・電話で講座を申し込んだ方と、ホームページで利用登録していた方。件数：保管されていた全件にあたる約121万人分（漏えいしたとみられる件数）。項目：会員番号・氏名（漢字・カナ）・住所・電話番号・生年月日・性別・メールアドレス・その他連絡先など。銀行口座・クレジットカード情報は含まれない",
  "eventId": "manual:da20ca67e07bc846908cdf8c",
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "id": "da20ca67e07bc846908cdf8cac73a5599ee7110596f8757dfeb5c4e917cb4dc0",
  "occurredAt": "2026-11-28",
  "organization": "NHK文化センター",
  "organizationReading": "えぬえいちけいぶんかせんたー",
  "publishedAt": "2026-11-29",
  "responseStatus": "公式情報の対処案内を確認",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "sourceUpdatedAt": "2026-12-02",
  "sources": [
   {
    "url": "https://www.nhk-cul-online.jp/",
    "name": "NHK文化センター公式「NHK文化センターにおける個人情報の漏えいについて（第2報）」（2026年12月2日、第1報は2026年11月29日）",
    "checkedAt": "2026-12-14"
   }
  ],
  "state": "注意",
  "summary": "NHK文化センターは2026年11月29日、サイトへの第三者による不正アクセスで、講座を受講した方の個人情報が漏えいしたことが分かったと発表しました（第1報）。12月2日の第2報でも、漏えいしたとみられるのは保管されていた全件にあたる約121万人分で、対象は過去5年間に窓口や電話で講座を申し込んだ方と、ホームページで利用登録していた方です。銀行口座やクレジットカードの情報は含まれていません。ホームページのサービスは停止中で、外部の専門業者による調査が続いています。",
  "title": "NHK文化センター：不正アクセスで受講者約121万人分の個人情報が漏えい",
  "translationStatus": {
   "en": {
    "action": "パスワードの変更は案内されていません。対象のうちメールDMに登録している方には、12月2日から3日にかけて、送信元 info.service@nhkcul.co.jp から個別メールが送られています。NHK文化センターを名乗る不審な電話・メール・メッセージ・郵便物を受け取った場合は、個人情報を伝えたり、リンクを開いたりしないでください。問い合わせは専用アドレス（privacy@nhkcul.co.jp）で受け付けています。新たな事実は公式ホームページや公式Xで知らされます。",
    "summary": "NHK文化センターは2026年11月29日、サイトへの第三者による不正アクセスで、講座を受講した方の個人情報が漏えいしたことが分かったと発表しました（第1報）。12月2日の第2報でも、漏えいしたとみられるのは保管されていた全件にあたる約121万人分で、対象は過去5年間に窓口や電話で講座を申し込んだ方と、ホームページで利用登録していた方です。銀行口座やクレジットカードの情報は含まれていません。ホームページのサービスは停止中で、外部の専門業者による調査が続いています。"
   },
   "ja": {
    "action": "パスワードの変更は案内されていません。対象のうちメールDMに登録している方には、12月2日から3日にかけて、送信元 info.service@nhkcul.co.jp から個別メールが送られています。NHK文化センターを名乗る不審な電話・メール・メッセージ・郵便物を受け取った場合は、個人情報を伝えたり、リンクを開いたりしないでください。問い合わせは専用アドレス（privacy@nhkcul.co.jp）で受け付けています。新たな事実は公式ホームページや公式Xで知らされます。",
    "summary": "NHK文化センターは2026年11月29日、サイトへの第三者による不正アクセスで、講座を受講した方の個人情報が漏えいしたことが分かったと発表しました（第1報）。12月2日の第2報でも、漏えいしたとみられるのは保管されていた全件にあたる約121万人分で、対象は過去5年間に窓口や電話で講座を申し込んだ方と、ホームページで利用登録していた方です。銀行口座やクレジットカードの情報は含まれていません。ホームページのサービスは停止中で、外部の専門業者による調査が続いています。"
   }
  },
  "translations": {
   "en": {},
   "ja": {
    "action": "パスワードの変更は案内されていません。対象のうちメールDMに登録している方には、12月2日から3日にかけて、送信元 info.service@nhkcul.co.jp から個別メールが送られています。NHK文化センターを名乗る不審な電話・メール・メッセージ・郵便物を受け取った場合は、個人情報を伝えたり、リンクを開いたりしないでください。問い合わせは専用アドレス（privacy@nhkcul.co.jp）で受け付けています。新たな事実は公式ホームページや公式Xで知らされます。",
    "summary": "NHK文化センターは2026年11月29日、サイトへの第三者による不正アクセスで、講座を受講した方の個人情報が漏えいしたことが分かったと発表しました（第1報）。12月2日の第2報でも、漏えいしたとみられるのは保管されていた全件にあたる約121万人分で、対象は過去5年間に窓口や電話で講座を申し込んだ方と、ホームページで利用登録していた方です。銀行口座やクレジットカードの情報は含まれていません。ホームページのサービスは停止中で、外部の専門業者による調査が続いています。"
   }
  },
  "updatedAt": "2026-12-02",
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください"
 },
 {
  "action": "食べチョクと同じパスワードを他のサービスでも使っている人は、そのサービスのパスワードを変更してください（漏えいしたのは変換後のパスワードデータですが、元のパスワードを割り出される可能性は完全に否定できないとされています）。食べチョクのパスワードは再開後の初回ログイン時に再設定が必要です。食べチョクを装った不審なメール・SMS・電話に注意し、リンクは開かないでください。会社からパスワードやクレジットカード番号を尋ねることはありません。自分が対象かどうかはお問い合わせ窓口で確認できます。",
  "attackType": "個人情報漏えい",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "cve": null,
  "cvss": null,
  "damage": "対象：会員、会員登録せずに購入した方、退会した方、メールマガジンのみ登録の方、お届け先の方、生産者、ふるさと納税利用者。人数：精査中。項目（登録・利用状況により異なる）：氏名・メールアドレス・IPアドレス・お届け/請求先情報・注文情報、ログイン用パスワード（bcryptで変換したもの）、生年月日・性別・住所録・世帯構成、レビュー・投稿・メッセージ、atone認証情報・利用記録（atone利用者のみ、認証情報は使用前に無効化済み）、生産者の氏名・メールアドレス・パスワード（変換済み）・所在地・電話番号・FAX番号・メッセージ、ふるさと納税の氏名・ふりがな・住所・電話番号・メールアドレス・性別・生年月日・ワンストップ特例申請情報・寄附申込内容・お届け先/依頼主情報。クレジットカード情報・お問い合わせ履歴（12月1日確認）、アレルギー等の情報・メールマガジン登録時の位置情報・生産者の口座情報/生年月日/インボイス登録番号（12月6日確認）は攻撃者の書き出した情報に含まれていない。一部アカウントへの第三者アクセスと個人情報の一部の閲覧が確認されている（書き換えや注文・決済の操作は未確認）",
  "eventId": "manual:08a0e53decc522ff38711745",
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "id": "08a0e53decc522ff387117453cc983cfb339b39ec14a9908c38055b76e1b6c7a",
  "occurredAt": "2026-11-27",
  "organization": "ビビッドガーデン（食べチョク）",
  "organizationReading": "びびっどがーでん",
  "publishedAt": "2026-11-30",
  "responseStatus": "公式情報の対処案内を確認",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "sourceUpdatedAt": null,
  "sources": [
   {
    "url": "https://vivid-garden.co.jp/news/20261130-security-incident",
    "name": "ビビッドガーデン公式「サイバー攻撃による個人情報の漏えいに関するお知らせとお詫び」（2026年11月30日、12月6日更新）",
    "checkedAt": "2026-12-14"
   }
  ],
  "state": "注意",
  "summary": "ビビッドガーデンは2026年11月30日、産直通販サイト「食べチョク」へのサイバー攻撃で、顧客と生産者の個人情報が漏えいしたことを確認したと発表しました。対象は会員だけでなく、会員登録せずに購入した方、退会した方、お届け先の方、生産者、ふるさと納税の利用者も含まれます。対象となる方の人数は精査中です。生産者の情報と一部の購入者の情報は攻撃者に取得されたことが記録で確認されています。クレジットカード情報は、12月1日に攻撃者の書き出した情報に含まれていなかったことが確認されています。サービスは12月6日に再開しています。",
  "title": "食べチョク：サイバー攻撃で顧客と生産者の個人情報が漏えい、人数は精査中",
  "translationStatus": {
   "en": {
    "action": "pending",
    "summary": "pending"
   },
   "ja": {
    "action": "original",
    "summary": "original"
   }
  },
  "translations": {
   "en": {},
   "ja": {
    "action": "食べチョクと同じパスワードを他のサービスでも使っている人は、そのサービスのパスワードを変更してください（漏えいしたのは変換後のパスワードデータですが、元のパスワードを割り出される可能性は完全に否定できないとされています）。食べチョクのパスワードは再開後の初回ログイン時に再設定が必要です。食べチョクを装った不審なメール・SMS・電話に注意し、リンクは開かないでください。会社からパスワードやクレジットカード番号を尋ねることはありません。自分が対象かどうかはお問い合わせ窓口で確認できます。",
    "summary": "ビビッドガーデンは2026年11月30日、産直通販サイト「食べチョク」へのサイバー攻撃で、顧客と生産者の個人情報が漏えいしたことを確認したと発表しました。対象は会員だけでなく、会員登録せずに購入した方、退会した方、お届け先の方、生産者、ふるさと納税の利用者も含まれます。対象となる方の人数は精査中です。生産者の情報と一部の購入者の情報は攻撃者に取得されたことが記録で確認されています。クレジットカード情報は、12月1日に攻撃者の書き出した情報に含まれていなかったことが確認されています。サービスは12月6日に再開しています。"
   }
  },
  "updatedAt": "2026-12-06",
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください"
 },
 {
  "action": "Medical Note IDの一部のアカウントで、第三者によるパスワードの不正な変更が確認されています。該当する方には個別に連絡されます。Medical Note IDと同じパスワードを他のサービスでも使っている人は、そのサービスのパスワードを変更してください。メディカルノートや医療機関を装ったメール・SMS・電話に注意し、リンクや添付ファイルは開かないでください。会社からパスワードやお支払いをお願いすることはありません。問い合わせは個人情報に関するお問い合わせ窓口（info_privacy@medicalnote.co.jp）へ。",
  "attackType": "個人情報漏えい",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "cve": null,
  "cvss": null,
  "damage": "Hospital Manager（医療機関向け予約システム）：12,428件、予約者の氏名・連絡先・予約内容等。医療相談：5,858件（3,684名）、非公開の相談内容（氏名・連絡先は含まない）。Medical Note ID：約57.7万件、主にメールアドレス、登録者はプロフィール（任意入力項目）。同社宛て受信メール：14,624通、送信者の名前・連絡先・本文等（取引先との業務メールは含まない）。その他：法人向けサービス利用者のメールアドレス等（対象者に個別通知）。件数は2026年11月30日時点、サービスの間で同じ方が含まれる場合があるため合計は記載なし。予約時に添付した画像（健康保険証など）は漏えいしていないことを確認。医師免許証等の画像は漏えいの事実は未確認だが取得された可能性があるものとして扱われている。クレジットカード番号の漏えいは未確認",
  "eventId": "manual:80e5835a7c547ebe616f52e7",
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "id": "80e5835a7c547ebe616f52e7f720c821da450bd574693b1c4da6befd6385cfd6",
  "occurredAt": "2026-11-25",
  "organization": "メディカルノート",
  "organizationReading": "めでぃかるのーと",
  "publishedAt": "2026-12-01",
  "responseStatus": "公式情報の対処案内を確認",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "sourceUpdatedAt": null,
  "sources": [
   {
    "url": "https://medicalnote.co.jp/posts/klyniEA8",
    "name": "メディカルノート公式「当社サービスへの不正アクセスによる個人情報の漏洩に関するお詫びとお知らせ」（2026年12月1日、12月2日・12月10日追記）",
    "checkedAt": "2026-12-14"
   }
  ],
  "state": "注意",
  "summary": "メディカルノートは2026年12月1日、サービスへの第三者による不正アクセスで、利用者の個人情報の一部が外部に漏えいしたことが判明したと発表しました。対象は、医療機関向け予約システム「Hospital Manager」12,428件、非公開の医療相談5,858件（3,684名）、会員サービス「Medical Note ID」約57.7万件、同社宛ての受信メール14,624通などです（2026年11月30日時点、漏えいの恐れがあるものを含む）。クレジットカード番号の漏えいは確認されていません。すべてのサービスは12月1日0時から一時停止しています。 2026年12月10日の追記では、予約記録49件と医師向けサービスの利用者152件が対象に追加され、医療情報サイトの閲覧が再開されました（他のサービスは停止が続いています）。",
  "title": "メディカルノート：不正アクセスで会員情報約57.7万件など個人情報が漏えい",
  "translationStatus": {
   "en": {
    "action": "pending",
    "summary": "pending"
   },
   "ja": {
    "action": "original",
    "summary": "original"
   }
  },
  "translations": {
   "en": {},
   "ja": {
    "action": "Medical Note IDの一部のアカウントで、第三者によるパスワードの不正な変更が確認されています。該当する方には個別に連絡されます。Medical Note IDと同じパスワードを他のサービスでも使っている人は、そのサービスのパスワードを変更してください。メディカルノートや医療機関を装ったメール・SMS・電話に注意し、リンクや添付ファイルは開かないでください。会社からパスワードやお支払いをお願いすることはありません。問い合わせは個人情報に関するお問い合わせ窓口（info_privacy@medicalnote.co.jp）へ。",
    "summary": "メディカルノートは2026年12月1日、サービスへの第三者による不正アクセスで、利用者の個人情報の一部が外部に漏えいしたことが判明したと発表しました。対象は、医療機関向け予約システム「Hospital Manager」12,428件、非公開の医療相談5,858件（3,684名）、会員サービス「Medical Note ID」約57.7万件、同社宛ての受信メール14,624通などです（2026年11月30日時点、漏えいの恐れがあるものを含む）。クレジットカード番号の漏えいは確認されていません。すべてのサービスは12月1日0時から一時停止しています。 2026年12月10日の追記では、予約記録49件と医師向けサービスの利用者152件が対象に追加され、医療情報サイトの閲覧が再開されました（他のサービスは停止が続いています）。"
   }
  },
  "updatedAt": "2026-12-10",
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください"
 },
 {
  "action": "シネマポイント会員は、公式サイトのマイページからパスワードを変更してください（パスワードは暗号化して保存していたとされています）。同じまたは似たパスワードを他のサービスでも使っている場合は、そちらも変更してください。109シネマズや関係機関を装った不審なメールや連絡に注意し、記載されたURLへのアクセスや添付ファイルの開封、個人情報・パスワードの入力はしないでください。漏えいの可能性のある会員には、登録メールアドレス宛てに個別に連絡するとされています。クレジットカード情報とその他の決済情報は対象に含まれていません。",
  "attackType": "個人情報漏えい",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "cve": null,
  "cvss": null,
  "damage": "シネマポイント会員情報約170万件：会員番号・ログインID・氏名・生年月日・性別・住所・電話番号・メールアドレス・パスワード・鑑賞履歴（日時・劇場・作品）。ログインID・氏名・生年月日・住所・電話番号・メールアドレス・パスワードは暗号化して保存していた項目。WEBキャンペーン応募者情報最大91,364件（2014年8月3日〜2024年2月22日に一部のキャンペーンへ応募した人）：シネマポイント会員番号・氏名・年齢・性別・住所・電話番号・メールアドレス・職業。退会者情報約1万5千件（約170万件とは別）：退会者の会員ID・氏名・氏名かな（いずれも暗号化して保存）。クレジットカード情報とその他の決済情報は含まれていない。2024年2月23日以降のWEBキャンペーン応募情報は、現時点で漏えいの可能性が確認されていない",
  "eventId": "manual:37a1cb169c8a274bddfa2815",
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "id": "37a1cb169c8a274bddfa2815f6222f191dcdcd666747594326e9b64940280711",
  "occurredAt": "2026-12-01",
  "organization": "109シネマズ（東急レクリエーション）",
  "organizationReading": "いちまるきゅうしねまず",
  "publishedAt": "2026-12-02",
  "responseStatus": "公式情報の対処案内を確認",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "sourceUpdatedAt": null,
  "sources": [
   {
    "checkedAt": "2026-12-14",
    "name": "109シネマズ公式「１０９シネマズ公式ウェブサイトへの不正アクセスによる個人情報漏えいの可能性に関するお詫びとお知らせ」（2026年12月2日）",
    "url": "https://109cinemas.net/news/10220.html"
   },
   {
    "checkedAt": "2026-12-14",
    "name": "109シネマズ公式「１０９シネマズ公式ウェブサイトへの不正アクセスによる個人情報漏えいの可能性に関するお詫びとお知らせ（第３報）」（2026年12月10日）",
    "url": "https://109cinemas.net/news/10236.html"
   }
  ],
  "state": "注意",
  "summary": "東急レクリエーションは2026年12月2日、109シネマズ公式ウェブサイトへの第三者による不正アクセス（2026年12月1日未明に検知）により、個人情報が漏えいした可能性があると発表しました。12月10日の第3報では、漏えいした可能性のある情報として、シネマポイント会員情報約170万件、2014年8月3日〜2024年2月22日に一部のWEBキャンペーンへ応募した人の情報最大91,364件、退会者情報約1万5千件（約170万件とは別）が挙げられています。会員情報には暗号化して保存していたパスワードや鑑賞履歴も含まれます。クレジットカード情報とその他の決済情報は含まれていません。影響範囲の調査が続いています。",
  "title": "109シネマズ：公式ウェブサイトへの不正アクセスでシネマポイント会員情報約170万件などが漏えいした可能性",
  "translationStatus": {
   "en": {
    "action": "pending",
    "summary": "pending"
   },
   "ja": {
    "action": "original",
    "summary": "original"
   }
  },
  "translations": {
   "en": {},
   "ja": {
    "action": "シネマポイント会員は、公式サイトのマイページからパスワードを変更してください（パスワードは暗号化して保存していたとされています）。同じまたは似たパスワードを他のサービスでも使っている場合は、そちらも変更してください。109シネマズや関係機関を装った不審なメールや連絡に注意し、記載されたURLへのアクセスや添付ファイルの開封、個人情報・パスワードの入力はしないでください。漏えいの可能性のある会員には、登録メールアドレス宛てに個別に連絡するとされています。クレジットカード情報とその他の決済情報は対象に含まれていません。",
    "summary": "東急レクリエーションは2026年12月2日、109シネマズ公式ウェブサイトへの第三者による不正アクセス（2026年12月1日未明に検知）により、個人情報が漏えいした可能性があると発表しました。12月10日の第3報では、漏えいした可能性のある情報として、シネマポイント会員情報約170万件、2014年8月3日〜2024年2月22日に一部のWEBキャンペーンへ応募した人の情報最大91,364件、退会者情報約1万5千件（約170万件とは別）が挙げられています。会員情報には暗号化して保存していたパスワードや鑑賞履歴も含まれます。クレジットカード情報とその他の決済情報は含まれていません。影響範囲の調査が続いています。"
   }
  },
  "updatedAt": "2026-12-10",
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください"
 },
 {
  "action": "PAL CLOSETのパスワードを変更してください。パスワードはハッシュ化（不可逆な変換）された状態で保管されていましたが、会社は念のための変更をお願いしています。PAL CLOSETと同じパスワードを他のサービスでも使っている場合は、そのサービスのパスワードも変更してください。対象者には順次メールで個別に案内されます。パルや配送業者、各種ECサイトなどを装った不審なメール・電話のURLや添付ファイルは開かないでください。会社グループからメールや電話でパスワード・クレジットカード情報・暗証番号を尋ねることはありません。問い合わせはPAL CLOSETお客様サポート（0120-053-366、10:00〜17:00、年末年始を除く）へ。",
  "attackType": "個人情報漏えい",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "cve": null,
  "cvss": null,
  "damage": "会員情報約960万件（アカウント件数）、うち注文情報約408万件。項目：会員番号、氏名、メールアドレス、パスワード（ハッシュ化されたもの）、性別、生年月日、会員ランク、累計購入金額、会員バーコード、会員識別キー、初期登録メールアドレス、アカウント番号、外部サービスID、社員区分・社員番号、コメント、届け先等の氏名、届け先名称、電話番号、郵便番号、住所、会員トークン、最終認証日時、登録日時、最終修正日時、担当者ID、移行フラグ、注文データ。退会者の情報も含む。クレジットカード情報は保持しておらず含まれない。流出情報の不正利用・二次被害は現時点で未確認。影響範囲や件数は今後の調査で変更の可能性あり",
  "eventId": "manual:4ade95474ea1005fbe83a9ff",
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "id": "4ade95474ea1005fbe83a9ffbcca5be09763396719852ad0a9355be5d0592f93",
  "occurredAt": "2026-12-01",
  "organization": "パル（PAL CLOSET）",
  "organizationReading": "ぱる",
  "publishedAt": "2026-12-02",
  "responseStatus": "公式情報の対処案内を確認",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "sourceUpdatedAt": null,
  "sources": [
   {
    "checkedAt": "2026-12-14",
    "name": "パルグループホールディングス適時開示「当社連結子会社のシステムへの不正アクセスによる個人情報漏えいに関するお詫びとお知らせ」（2026年12月8日）",
    "url": "https://www.release.tdnet.info/inbs/140120261208593063.pdf"
   }
  ],
  "state": "注意",
  "summary": "パルグループホールディングスは2026年12月8日、連結子会社のパルが運営するECサイト「PAL CLOSET」のシステムへの不正アクセスにより、サーバー内に保管していた会員情報約960万件（アカウント件数、うち注文情報約408万件）が外部へ流出したと判断したと発表しました（12月2日の第一報に続く公表）。2026年12月1日に不正アクセスが判明し、システムの一部に存在した脆弱性が悪用されたと判断されています。ハッシュ化されたパスワードも含まれますが、クレジットカード情報はパルでは保持しておらず含まれていません。退会した人の情報も含まれます。現時点で流出情報の不正利用や二次被害は確認されておらず、影響範囲や件数は今後の調査で変わる可能性があります。サイトは脆弱性の改修と安全対策のうえ2026年12月2日21時35分に再開しています。",
  "title": "パル「PAL CLOSET」：システムへの不正アクセスで会員情報約960万件が流出したと判断",
  "translationStatus": {
   "en": {
    "action": "pending",
    "summary": "pending"
   },
   "ja": {
    "action": "original",
    "summary": "original"
   }
  },
  "translations": {
   "en": {},
   "ja": {
    "action": "PAL CLOSETのパスワードを変更してください。パスワードはハッシュ化（不可逆な変換）された状態で保管されていましたが、会社は念のための変更をお願いしています。PAL CLOSETと同じパスワードを他のサービスでも使っている場合は、そのサービスのパスワードも変更してください。対象者には順次メールで個別に案内されます。パルや配送業者、各種ECサイトなどを装った不審なメール・電話のURLや添付ファイルは開かないでください。会社グループからメールや電話でパスワード・クレジットカード情報・暗証番号を尋ねることはありません。問い合わせはPAL CLOSETお客様サポート（0120-053-366、10:00〜17:00、年末年始を除く）へ。",
    "summary": "パルグループホールディングスは2026年12月8日、連結子会社のパルが運営するECサイト「PAL CLOSET」のシステムへの不正アクセスにより、サーバー内に保管していた会員情報約960万件（アカウント件数、うち注文情報約408万件）が外部へ流出したと判断したと発表しました（12月2日の第一報に続く公表）。2026年12月1日に不正アクセスが判明し、システムの一部に存在した脆弱性が悪用されたと判断されています。ハッシュ化されたパスワードも含まれますが、クレジットカード情報はパルでは保持しておらず含まれていません。退会した人の情報も含まれます。現時点で流出情報の不正利用や二次被害は確認されておらず、影響範囲や件数は今後の調査で変わる可能性があります。サイトは脆弱性の改修と安全対策のうえ2026年12月2日21時35分に再開しています。"
   }
  },
  "updatedAt": "2026-12-08",
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください"
 },
 {
  "action": "クレジットカード番号の漏えいは確認されておらず、漏えい項目として公表されたものにパスワードは含まれていません。そのため、パスワード変更は必須ではありません。漏えいが判明した人には、準備ができ次第、個別にお知らせとお詫びの連絡があるとされています。氏名・住所・電話番号などを使った不審な郵便物や迷惑電話、SMSが届くおそれがあるため、ビューカードを名乗る連絡でもリンクを開いたり個人情報を入力したりせず、公式窓口（ビューカードセンター 03-6685-7000、9:00～17:30）で確認してください。カードの利用明細に覚えのない請求がないかも確認してください。",
  "attackType": "個人情報漏えい",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "cve": null,
  "cvss": null,
  "damage": "漏えいが確認されたのは4,838件。項目：氏名・性別・生年月日・電話番号・住所。クレジットカード番号の漏えいは確認されていない。原因は調査中（2026年12月2日発表時点）",
  "eventId": "manual:30ffb9576993fbb2bf9c0cde",
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "id": "30ffb9576993fbb2bf9c0cdef0adbe35684d8b06672ddc4b673b5f57d2d18b8e",
  "occurredAt": "2026-11-30",
  "organization": "ビューカード",
  "organizationReading": "びゅーかーど",
  "publishedAt": "2026-12-02",
  "responseStatus": "公式情報の対処案内を確認",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "sourceUpdatedAt": null,
  "sources": [
   {
    "checkedAt": "2026-12-14",
    "name": "ビューカード公式「不正アクセスに伴う個人情報漏えいについて」（2026年12月2日）",
    "url": "https://www.jreast.co.jp/card/news/pdf/20261202.pdf"
   },
   {
    "checkedAt": "2026-12-14",
    "name": "ビューカード公式「【2026年12月11日更新】サービス稼働状況」",
    "url": "https://www.jreast.co.jp/card/caution/notice2612050430.html/"
   }
  ],
  "state": "注意",
  "summary": "ビューカードは2026年12月2日、会員サイト「VIEW's NET」が2026年11月30日に外部からの不正アクセスを受け、一部のお客さまの個人情報が漏えいしたことが12月1日に判明したと発表しました。漏えいが確認されたのは4,838件で、氏名・性別・生年月日・電話番号・住所が対象です。クレジットカード番号の漏えいは確認されていません。原因は調査中です。VIEW's NETとビューカードアプリは停止していましたが、2026年12月11日更新の公式案内で、システムの安全性が確認できたとしてサービスを再開したとされています。クレジットカードによる買い物や「VIEW ALTTE」などは通常どおり利用できるとされています。",
  "title": "ビューカード「VIEW's NET」：不正アクセスで個人情報4,838件が漏えい",
  "translationStatus": {
   "en": {
    "action": "pending",
    "summary": "pending"
   },
   "ja": {
    "action": "original",
    "summary": "original"
   }
  },
  "translations": {
   "en": {},
   "ja": {
    "action": "クレジットカード番号の漏えいは確認されておらず、漏えい項目として公表されたものにパスワードは含まれていません。そのため、パスワード変更は必須ではありません。漏えいが判明した人には、準備ができ次第、個別にお知らせとお詫びの連絡があるとされています。氏名・住所・電話番号などを使った不審な郵便物や迷惑電話、SMSが届くおそれがあるため、ビューカードを名乗る連絡でもリンクを開いたり個人情報を入力したりせず、公式窓口（ビューカードセンター 03-6685-7000、9:00～17:30）で確認してください。カードの利用明細に覚えのない請求がないかも確認してください。",
    "summary": "ビューカードは2026年12月2日、会員サイト「VIEW's NET」が2026年11月30日に外部からの不正アクセスを受け、一部のお客さまの個人情報が漏えいしたことが12月1日に判明したと発表しました。漏えいが確認されたのは4,838件で、氏名・性別・生年月日・電話番号・住所が対象です。クレジットカード番号の漏えいは確認されていません。原因は調査中です。VIEW's NETとビューカードアプリは停止していましたが、2026年12月11日更新の公式案内で、システムの安全性が確認できたとしてサービスを再開したとされています。クレジットカードによる買い物や「VIEW ALTTE」などは通常どおり利用できるとされています。"
   }
  },
  "updatedAt": "2026-12-11",
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください"
 },
 {
  "action": "公表された漏えい項目にパスワードは含まれていません。そのため、パスワード変更は必須ではありません。2026年6月1日以降に京都銀行の消費者ローンをWEBで申し込んだ人は、京都銀行からメールで個別案内が届いているか確認してください。ただし、京都銀行からの案内でURLから個人情報の入力をお願いすることはないとされています。京都銀行を名乗る不審な電話・メール・SMSのリンクは開かず、個人情報を入力しないでください。身に覚えのない連絡や不審な連絡を受けた場合は、京都銀行の問い合わせ窓口（0120-075-202、平日9時～17時）または警察などに相談してください。本人確認書類の画像が対象になった人は、銀行からの個別案内に従ってください。",
  "attackType": "個人情報漏えい",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "cve": null,
  "cvss": null,
  "damage": "対象：2026年6月1日以降にWEB申込手続きをした人のうち一部。メッセージボックスで送受信したメッセージに含まれる氏名・住所・電話番号・お申込に関する情報 10,638名（漏えいした項目は人ごとに異なり、詳細は調査中）。本人確認書類の画像データ（運転免許証・マイナンバーカード・健康保険資格確認書）26名。本件に起因する二次被害は現時点で確認されていない（2026年12月2日発表時点）",
  "eventId": "manual:a3231cf0c58b69624ba2ea46",
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "id": "a3231cf0c58b69624ba2ea467618a80be906bd91bc46d59226da1afe32dddab3",
  "occurredAt": "2026-11-30",
  "organization": "京都銀行",
  "organizationReading": "きょうとぎんこう",
  "publishedAt": "2026-12-02",
  "responseStatus": "公式情報の対処案内を確認",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "sourceUpdatedAt": null,
  "sources": [
   {
    "checkedAt": "2026-12-14",
    "name": "京都銀行公式「弊行が利用する外部システムへの不正アクセスによる個人情報漏えいに関するお詫びとお知らせ」（2026年12月2日）",
    "url": "https://www.kyotobank.co.jp/news/2026/1202_01.pdf"
   }
  ],
  "state": "注意",
  "summary": "京都銀行は2026年12月2日、消費者ローンのWEB申込に利用しているNTTデータのシステム「ローンデジタルプラットフォーム」への不正アクセスにより、お客さま情報の漏えいを確認したと発表しました。2026年11月30日にNTTデータが不正アクセスを検知してシステムを停止し、調査の結果、漏えいが確認されました。対象は2026年6月1日以降にWEBで申し込んだ人のうち一部で、メッセージボックスでやり取りした氏名・住所・電話番号・お申込に関する情報が10,638名分、本人確認書類（運転免許証・マイナンバーカード・健康保険資格確認書）の画像データが26名分です。漏えいした項目は人ごとに異なり、詳細は調査中です。本件に起因する二次被害は現時点で確認されていません。消費者ローンのWEB受付は停止しています。",
  "title": "京都銀行：ローン申込システムへの不正アクセスで10,638名分の情報と本人確認書類画像26名分が漏えい",
  "translationStatus": {
   "en": {
    "action": "pending",
    "summary": "pending"
   },
   "ja": {
    "action": "original",
    "summary": "original"
   }
  },
  "translations": {
   "en": {},
   "ja": {
    "action": "公表された漏えい項目にパスワードは含まれていません。そのため、パスワード変更は必須ではありません。2026年6月1日以降に京都銀行の消費者ローンをWEBで申し込んだ人は、京都銀行からメールで個別案内が届いているか確認してください。ただし、京都銀行からの案内でURLから個人情報の入力をお願いすることはないとされています。京都銀行を名乗る不審な電話・メール・SMSのリンクは開かず、個人情報を入力しないでください。身に覚えのない連絡や不審な連絡を受けた場合は、京都銀行の問い合わせ窓口（0120-075-202、平日9時～17時）または警察などに相談してください。本人確認書類の画像が対象になった人は、銀行からの個別案内に従ってください。",
    "summary": "京都銀行は2026年12月2日、消費者ローンのWEB申込に利用しているNTTデータのシステム「ローンデジタルプラットフォーム」への不正アクセスにより、お客さま情報の漏えいを確認したと発表しました。2026年11月30日にNTTデータが不正アクセスを検知してシステムを停止し、調査の結果、漏えいが確認されました。対象は2026年6月1日以降にWEBで申し込んだ人のうち一部で、メッセージボックスでやり取りした氏名・住所・電話番号・お申込に関する情報が10,638名分、本人確認書類（運転免許証・マイナンバーカード・健康保険資格確認書）の画像データが26名分です。漏えいした項目は人ごとに異なり、詳細は調査中です。本件に起因する二次被害は現時点で確認されていません。消費者ローンのWEB受付は停止しています。"
   }
  },
  "updatedAt": null,
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください"
 },
 {
  "action": "今回発表された対象項目にパスワードは挙がっていません。「共育プロジェクト」で投稿型コンテンツを利用したり、各種イベントに申し込んだりした人は、対象となる方には速やかに個別に連絡するとされているので、その連絡を確認してください。漏えいしたおそれのある情報が、なりすましやフィッシング詐欺メール等に悪用される可能性があります。不審なメールを受信した場合は、添付ファイルを開いたり、本文中のURLリンクをクリックしたりせず、メールごと削除してください。厚生労働省や「共育プロジェクト」を名乗る連絡の確認は、公式サイトから行ってください。",
  "attackType": "個人情報漏えい",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "cve": null,
  "cvss": null,
  "damage": "合計6,508名分について漏えいのおそれを確認。項目：投稿型コンテンツの利用や各種イベントの申し込みを行った個人等のメールアドレスおよび電話番号、一部企業の担当者の氏名および連絡先等。データの改ざんや削除の形跡は未確認。本件に起因する個人情報の悪用や二次被害は現時点で未確認",
  "eventId": "manual:8ce273428ff472b876fc5052",
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "id": "8ce273428ff472b876fc5052abcb8d7147a387c772e412271dd4dd4d1a8e5fce",
  "occurredAt": null,
  "organization": "厚生労働省（共育プロジェクト）",
  "organizationReading": "こうせいろうどうしょう",
  "publishedAt": "2026-12-03",
  "responseStatus": "公式情報の対処案内を確認",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "sourceUpdatedAt": null,
  "sources": [
   {
    "checkedAt": "2026-12-14",
    "name": "厚生労働省公式「委託事業に係る不正アクセスによる個人情報の漏えいのおそれについて」（2026年12月3日）",
    "url": "https://www.mhlw.go.jp/stf/newpage_77767.html"
   }
  ],
  "state": "注意",
  "summary": "厚生労働省は2026年12月3日、委託事業「共働き・共育て推進事業（共育（トモイク）プロジェクト）」のウェブサイト（「共育プロジェクト」サイト等）が第三者による不正アクセスを受け、合計6,508名分の個人情報が漏えいしたおそれがあると発表しました。対象は、投稿型コンテンツの利用や各種イベントの申し込みを行った個人等のメールアドレスおよび電話番号、一部企業の担当者の氏名および連絡先等です。漏えいが確定したと発表されたものではなく、「漏えいしたおそれ」が確認された段階です。データの改ざんや削除の形跡は確認されておらず、本件に起因する個人情報の悪用や二次被害も現時点で確認されていません。不正アクセス元のIPアドレスの遮断、不正なプログラムの撤去、一部機能の改修を実施し、現在はウェブサイトの安全性を確認しているとしています。",
  "title": "厚生労働省「共育プロジェクト」：委託先サイトへの不正アクセスで6,508名分の個人情報が漏えいしたおそれ",
  "translationStatus": {
   "en": {
    "action": "pending",
    "summary": "pending"
   },
   "ja": {
    "action": "original",
    "summary": "original"
   }
  },
  "translations": {
   "en": {},
   "ja": {
    "action": "今回発表された対象項目にパスワードは挙がっていません。「共育プロジェクト」で投稿型コンテンツを利用したり、各種イベントに申し込んだりした人は、対象となる方には速やかに個別に連絡するとされているので、その連絡を確認してください。漏えいしたおそれのある情報が、なりすましやフィッシング詐欺メール等に悪用される可能性があります。不審なメールを受信した場合は、添付ファイルを開いたり、本文中のURLリンクをクリックしたりせず、メールごと削除してください。厚生労働省や「共育プロジェクト」を名乗る連絡の確認は、公式サイトから行ってください。",
    "summary": "厚生労働省は2026年12月3日、委託事業「共働き・共育て推進事業（共育（トモイク）プロジェクト）」のウェブサイト（「共育プロジェクト」サイト等）が第三者による不正アクセスを受け、合計6,508名分の個人情報が漏えいしたおそれがあると発表しました。対象は、投稿型コンテンツの利用や各種イベントの申し込みを行った個人等のメールアドレスおよび電話番号、一部企業の担当者の氏名および連絡先等です。漏えいが確定したと発表されたものではなく、「漏えいしたおそれ」が確認された段階です。データの改ざんや削除の形跡は確認されておらず、本件に起因する個人情報の悪用や二次被害も現時点で確認されていません。不正アクセス元のIPアドレスの遮断、不正なプログラムの撤去、一部機能の改修を実施し、現在はウェブサイトの安全性を確認しているとしています。"
   }
  },
  "updatedAt": null,
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください"
 },
 {
  "action": "対象となる方には個別に電子メールで連絡するとされています。登録したメールアドレスを確認してください。ベアーズや関係企業を装った不審なメール等に注意し、心当たりのないURLへのアクセスや添付ファイルの開封、個人情報の入力はしないでください。口座情報を伝えた覚えがある人は、口座の入出金明細に覚えのない取引がないか確認してください。鍵を預けている人は、自分の鍵管理情報が対象に含まれるか公式窓口（support@happy-bears.com、代表電話03-5640-0211）で確認してください。スタッフ用ログイン情報と同じパスワードを他のサービスでも使っている場合は、そちらのパスワードも変更してください。決済に必要なクレジットカード情報は保持しておらず、漏えいはないとされています。",
  "attackType": "個人情報漏えい",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "cve": null,
  "cvss": null,
  "damage": "対象：183,886人（お客様97,572人、従業員86,314人）。2026年12月1日に不正に取得されていたことが同月3日に判明。項目：氏名・住所・電話番号・メールアドレス・生年月日・口座情報・鍵管理情報・当社スタッフ用ログイン情報（項目は対象となる人によって異なる）。決済に必要なクレジットカード情報は保持しておらず、漏えいはない",
  "eventId": "manual:fe5e6a10d69ad7827e46db5b",
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "id": "fe5e6a10d69ad7827e46db5b8a2625b3bf803341a3b407b8d9bfcd98d3888ef6",
  "occurredAt": "2026-12-01",
  "organization": "ベアーズ",
  "organizationReading": "べあーず",
  "publishedAt": "2026-12-04",
  "responseStatus": "公式情報の対処案内を確認",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "sourceUpdatedAt": null,
  "sources": [
   {
    "checkedAt": "2026-12-14",
    "name": "ベアーズ公式「当社システムへの不正アクセスによる個人情報漏洩に関するお詫びとお知らせ」（2026年12月4日）",
    "url": "https://www.happy-bears.com/news/detail36041/"
   }
  ],
  "state": "注意",
  "summary": "ベアーズは2026年12月4日、基幹システムへの第三者による不正アクセスにより、2026年12月1日に一部のお客様と従業員の個人情報が不正に取得されていたことが判明したと発表しました。対象は183,886人（お客様97,572人、従業員86,314人）です。漏えいした情報には氏名・住所・電話番号・メールアドレス・生年月日に加え、口座情報、鍵管理情報、当社スタッフ用ログイン情報が含まれますが、項目は対象となる人によって異なります。決済に必要なクレジットカード情報は保持しておらず、その漏えいはないとしています。原因究明と再発防止措置が進められています。",
  "title": "ベアーズ：基幹システムへの不正アクセスでお客様と従業員183,886人の個人情報が漏えい",
  "translationStatus": {
   "en": {
    "action": "pending",
    "summary": "pending"
   },
   "ja": {
    "action": "original",
    "summary": "original"
   }
  },
  "translations": {
   "en": {},
   "ja": {
    "action": "対象となる方には個別に電子メールで連絡するとされています。登録したメールアドレスを確認してください。ベアーズや関係企業を装った不審なメール等に注意し、心当たりのないURLへのアクセスや添付ファイルの開封、個人情報の入力はしないでください。口座情報を伝えた覚えがある人は、口座の入出金明細に覚えのない取引がないか確認してください。鍵を預けている人は、自分の鍵管理情報が対象に含まれるか公式窓口（support@happy-bears.com、代表電話03-5640-0211）で確認してください。スタッフ用ログイン情報と同じパスワードを他のサービスでも使っている場合は、そちらのパスワードも変更してください。決済に必要なクレジットカード情報は保持しておらず、漏えいはないとされています。",
    "summary": "ベアーズは2026年12月4日、基幹システムへの第三者による不正アクセスにより、2026年12月1日に一部のお客様と従業員の個人情報が不正に取得されていたことが判明したと発表しました。対象は183,886人（お客様97,572人、従業員86,314人）です。漏えいした情報には氏名・住所・電話番号・メールアドレス・生年月日に加え、口座情報、鍵管理情報、当社スタッフ用ログイン情報が含まれますが、項目は対象となる人によって異なります。決済に必要なクレジットカード情報は保持しておらず、その漏えいはないとしています。原因究明と再発防止措置が進められています。"
   }
  },
  "updatedAt": null,
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください"
 },
 {
  "action": "パスワードはシステムに保有されておらず、漏えいの対象外です。対象の人には2026年12月4日から順次、SMS・電話・メールで連絡するとされています。注文した商品名などを挙げてダイソーを装う不審なメール・SMS・電話が届く可能性があります。記載されたURLや添付ファイルは開かず、個人情報を入力しないでください。大創産業がメール・SMS・電話でクレジットカード番号や暗証番号、パスワードを尋ねることはありません。心当たりの確認はお客さま相談室（0120-152-206、日祝日を除く午前9時〜午後5時30分）へ。",
  "attackType": "個人情報漏えい",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "cve": null,
  "cvss": null,
  "damage": "対象：2021年2月18日〜2026年11月30日にDAISO店舗で商品の別注（店舗取り寄せ）を申し込んだ人のうち約26.6万件（266,080件）。項目：氏名・電話番号・メールアドレス（任意で登録した一部の人のみ）・注文内容（商品名・数量・受取店舗名）。クレジットカード情報・銀行口座情報・住所・生年月日・パスワードはシステム上に保有しておらず対象外",
  "eventId": "manual:9c79bca33161a3ff697e65dd",
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "id": "9c79bca33161a3ff697e65ddab786837774ba25f44f2adf594c5002d797d90df",
  "occurredAt": null,
  "organization": "大創産業（ダイソー）",
  "organizationReading": "だいそうさんぎょう",
  "publishedAt": "2026-12-04",
  "responseStatus": "公式情報の対処案内を確認",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "sourceUpdatedAt": null,
  "sources": [
   {
    "checkedAt": "2026-12-14",
    "name": "大創産業公式「店舗別注システムへの不正アクセスによる個人情報漏洩のお詫びとお知らせ」（2026年12月4日）",
    "url": "https://www.daiso-sangyo.co.jp/wp-content/uploads/2026/12/cebb524ac5ae51e506d5a38c002c45b7.pdf"
   }
  ],
  "state": "注意",
  "summary": "大創産業は2026年12月4日、DAISO店舗で受け付けていた「商品の別注（店舗取り寄せ）」の受付システムに第三者が不正にアクセスし、別注を利用した人の個人情報が外部に漏えいしたと発表しました。管理者権限が不正に取得され、顧客情報が閲覧・取得されたことがアクセスログで確認されています。対象は2021年2月18日〜2026年11月30日に別注を申し込んだ人のうち約26.6万件（266,080件）で、氏名・電話番号・メールアドレス（一部）・注文内容が対象です。侵入経路は調査中です。本件に起因する二次被害は現時点で確認されていません。全店舗で別注の受付は停止していますが、店舗の通常営業とネットストア・オンラインショップへの影響はないとされています。",
  "title": "大創産業（ダイソー）：店舗別注システムへの不正アクセスで個人情報約26.6万件が漏えい",
  "translationStatus": {
   "en": {
    "action": "pending",
    "summary": "pending"
   },
   "ja": {
    "action": "original",
    "summary": "original"
   }
  },
  "translations": {
   "en": {},
   "ja": {
    "summary": "大創産業は2026年12月4日、DAISO店舗で受け付けていた「商品の別注（店舗取り寄せ）」の受付システムに第三者が不正にアクセスし、別注を利用した人の個人情報が外部に漏えいしたと発表しました。管理者権限が不正に取得され、顧客情報が閲覧・取得されたことがアクセスログで確認されています。対象は2021年2月18日〜2026年11月30日に別注を申し込んだ人のうち約26.6万件（266,080件）で、氏名・電話番号・メールアドレス（一部）・注文内容が対象です。侵入経路は調査中です。本件に起因する二次被害は現時点で確認されていません。全店舗で別注の受付は停止していますが、店舗の通常営業とネットストア・オンラインショップへの影響はないとされています。",
    "action": "パスワードはシステムに保有されておらず、漏えいの対象外です。対象の人には2026年12月4日から順次、SMS・電話・メールで連絡するとされています。注文した商品名などを挙げてダイソーを装う不審なメール・SMS・電話が届く可能性があります。記載されたURLや添付ファイルは開かず、個人情報を入力しないでください。大創産業がメール・SMS・電話でクレジットカード番号や暗証番号、パスワードを尋ねることはありません。心当たりの確認はお客さま相談室（0120-152-206、日祝日を除く午前9時〜午後5時30分）へ。"
   }
  },
  "updatedAt": null,
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください"
 },
 {
  "action": "パスワードは漏えいのおそれがある項目に挙がっていません。熊本市へのふるさと納税（ふるさと応援寄附金）をした人は、株式会社サイバーレコードや関係先を装った不審なメール・SMS・電話・郵便物に注意してください。身に覚えのないメールやSMSのURL・添付ファイルは開かず、不審なサイトに氏名・生年月日・口座情報・パスワードなどを入力しないでください。漏えいしたおそれがある人には、順次メールなどで連絡予定とされています。",
  "attackType": "個人情報漏えい",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "cve": null,
  "cvss": null,
  "damage": "熊本市ふるさと応援寄附金（ふるさと納税）に係る個人情報 約72,000人分（詳細は精査中のため、漏えい情報と件数は今後変更となる可能性あり）。項目：寄附者等の氏名・住所・電話番号・メールアドレス・生年月日等（範囲は寄附者等ごとに異なる）",
  "eventId": "manual:c33b49a83ba4a3cfbab3a442",
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "id": "c33b49a83ba4a3cfbab3a442aebf506a8fb946a995e3b29d829700f4ef8f7f53",
  "occurredAt": null,
  "organization": "熊本市",
  "organizationReading": "くまもとし",
  "publishedAt": "2026-12-04",
  "responseStatus": "公式情報の対処案内を確認",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "sourceUpdatedAt": null,
  "sources": [
   {
    "checkedAt": "2026-12-14",
    "name": "熊本市公式「熊本市ふるさと応援寄附金業務受託事業者への不正アクセスについて」（2026年12月4日）",
    "url": "https://www.city.kumamoto.jp/kiji00374124/index.html"
   }
  ],
  "state": "注意",
  "summary": "熊本市は2026年12月4日、熊本市ふるさと応援寄附金（ふるさと納税）業務の受託事業者である株式会社サイバーレコードが利用するビジネスチャットサービスに、フィッシングによる第三者の不正アクセスがあり、チャット内で共有していた熊本市の寄附者等の個人情報が第三者に閲覧できる状態になったと発表しました。漏えいのおそれがあるのは約72,000人分で、氏名・住所・電話番号・メールアドレス・生年月日などが含まれ、範囲は人によって異なります。詳細は精査中で、漏えい情報と件数は今後変更となる可能性があります。現時点で本件に係る被害の情報は寄せられていません。原因は、取引先を名乗る偽の投稿のURLに社員がアクセスしてログインし、ログイン情報が盗まれたこととされています。",
  "title": "熊本市：ふるさと納税の寄附者情報約7.2万人分が漏えいしたおそれ",
  "translationStatus": {
   "en": {
    "action": "pending",
    "summary": "pending"
   },
   "ja": {
    "action": "original",
    "summary": "original"
   }
  },
  "translations": {
   "en": {},
   "ja": {
    "summary": "熊本市は2026年12月4日、熊本市ふるさと応援寄附金（ふるさと納税）業務の受託事業者である株式会社サイバーレコードが利用するビジネスチャットサービスに、フィッシングによる第三者の不正アクセスがあり、チャット内で共有していた熊本市の寄附者等の個人情報が第三者に閲覧できる状態になったと発表しました。漏えいのおそれがあるのは約72,000人分で、氏名・住所・電話番号・メールアドレス・生年月日などが含まれ、範囲は人によって異なります。詳細は精査中で、漏えい情報と件数は今後変更となる可能性があります。現時点で本件に係る被害の情報は寄せられていません。原因は、取引先を名乗る偽の投稿のURLに社員がアクセスしてログインし、ログイン情報が盗まれたこととされています。",
    "action": "パスワードは漏えいのおそれがある項目に挙がっていません。熊本市へのふるさと納税（ふるさと応援寄附金）をした人は、株式会社サイバーレコードや関係先を装った不審なメール・SMS・電話・郵便物に注意してください。身に覚えのないメールやSMSのURL・添付ファイルは開かず、不審なサイトに氏名・生年月日・口座情報・パスワードなどを入力しないでください。漏えいしたおそれがある人には、順次メールなどで連絡予定とされています。"
   }
  },
  "updatedAt": null,
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください"
 },
 {
  "action": "ログインパスワードとクレジットカード番号は含まれていないため、パスワード変更は必須ではありません。西武グループを装って個人情報の入力や支払いを求めるメール・SMS・電話・郵便物が届くおそれがあります。身に覚えのない連絡のリンクや添付ファイルを開いたり、個人情報を入力したりしないでください。両社からメール・SMS・電話でパスワードやクレジットカード番号を尋ねることはありません。登録内容やポイントの利用履歴に身に覚えのない変更がないか確認し、あった場合は公式の問い合わせフォームへ連絡してください。PASMO番号も漏えい項目に含まれるため、PASMOの利用状況にも注意してください。",
  "attackType": "個人情報漏えい",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "cve": null,
  "cvss": null,
  "damage": "約286万人。項目（登録のあるもの）：SEIBU PRINCE CLUBお客さま番号（家族のお客さま番号を含む）、氏名、生年月日、性別、配偶者有無、住所、電話番号、メールアドレス、ポイント数（ホテル＆レジャーポイント含む）、PASMO番号、菊華会情報、SEIBU PRINCE CLUBアプリ決済紐づけカード枚数。ログインパスワードとクレジットカード番号は含まれていない。「興味・関心事」の登録・変更・削除の有無は調査中",
  "eventId": "manual:aced6b7d47dd521e25318bc5",
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "id": "aced6b7d47dd521e25318bc52c06196ee37953e8e5c2fc510643f5e34de406a7",
  "occurredAt": "2026-11-19",
  "organization": "西武ホールディングス・西武・プリンスホテルズワールドワイド（SEIBU PRINCE CLUB）",
  "organizationReading": "せいぶ",
  "publishedAt": "2026-12-07",
  "responseStatus": "公式情報の対処案内を確認",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "sourceUpdatedAt": null,
  "sources": [
   {
    "checkedAt": "2026-12-14",
    "name": "西武ホールディングス・西武・プリンスホテルズワールドワイド公式「SEIBU PRINCE CLUB会員情報への不正アクセスに関するお詫びとお知らせ」（2026年12月7日）",
    "url": "https://www.seibuholdings.co.jp/file/20261207_spcweb_jp.pdf"
   }
  ],
  "state": "注意",
  "summary": "西武ホールディングスと西武・プリンスホテルズワールドワイドは2026年12月7日、Seibu Prince Global Rewardsアプリで会員誌を表示する際に使う、SEIBU PRINCE CLUBの会員情報を照会する仕組みに第三者が外部から直接アクセスを繰り返し、会員情報の一部が外部に漏えいしたと発表しました。漏えいした個人情報の数は約286万人です。不正な照会は2026年11月19日から12月1日にかけて確認されました。ログインパスワードとクレジットカード番号は含まれていません。対象会員には登録のメールアドレス等に順次個別に知らせるとしています。「興味・関心事」の登録内容が実際に登録・変更・削除されたかどうかは調査中です。",
  "title": "西武「SEIBU PRINCE CLUB」：会員情報照会の仕組みへの不正アクセスで約286万人分が漏えい",
  "translationStatus": {
   "en": {
    "action": "pending",
    "summary": "pending"
   },
   "ja": {
    "action": "original",
    "summary": "original"
   }
  },
  "translations": {
   "en": {},
   "ja": {
    "action": "ログインパスワードとクレジットカード番号は含まれていないため、パスワード変更は必須ではありません。西武グループを装って個人情報の入力や支払いを求めるメール・SMS・電話・郵便物が届くおそれがあります。身に覚えのない連絡のリンクや添付ファイルを開いたり、個人情報を入力したりしないでください。両社からメール・SMS・電話でパスワードやクレジットカード番号を尋ねることはありません。登録内容やポイントの利用履歴に身に覚えのない変更がないか確認し、あった場合は公式の問い合わせフォームへ連絡してください。PASMO番号も漏えい項目に含まれるため、PASMOの利用状況にも注意してください。",
    "summary": "西武ホールディングスと西武・プリンスホテルズワールドワイドは2026年12月7日、Seibu Prince Global Rewardsアプリで会員誌を表示する際に使う、SEIBU PRINCE CLUBの会員情報を照会する仕組みに第三者が外部から直接アクセスを繰り返し、会員情報の一部が外部に漏えいしたと発表しました。漏えいした個人情報の数は約286万人です。不正な照会は2026年11月19日から12月1日にかけて確認されました。ログインパスワードとクレジットカード番号は含まれていません。対象会員には登録のメールアドレス等に順次個別に知らせるとしています。「興味・関心事」の登録内容が実際に登録・変更・削除されたかどうかは調査中です。"
   }
  },
  "updatedAt": null,
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください"
 },
 {
  "action": "情報が漏洩した顧客には個別に案内されています。不審な電話、メール、SMSなどが行われる可能性があるため、身に覚えのない連絡や不審な連絡を受けた場合は、リンクや添付ファイルを開かず、個人情報を入力しないでください。相談は北陸電力送配電ネットワークサービスセンター（0120-837119、終日）または警察等へ。本人確認書類の写しが対象のため、公的機関や電力会社を装って書類の再提出や個人情報の入力を求める連絡にも注意してください。",
  "attackType": "個人情報漏えい",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "cve": null,
  "cvss": null,
  "damage": "対象339名（2025年7月1日以降にBルートサービスへ申し込んだ顧客）。漏洩した本人確認書類：運転免許証の写し、マイナンバーカードの写し等。当該システム以外への影響は現時点で未確認。電力の安定供給に支障なし",
  "eventId": "manual:7947a082d3c4876645219c5a",
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "id": "7947a082d3c4876645219c5ae72761086639d8cd1a25bdadac34b751432fa114",
  "occurredAt": "2026-12-03",
  "organization": "北陸電力送配電",
  "organizationReading": "ほくりくでんりょくそうはいでん",
  "publishedAt": "2026-12-09",
  "responseStatus": "公式情報の対処案内を確認",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "sourceUpdatedAt": null,
  "sources": [
   {
    "checkedAt": "2026-12-14",
    "name": "北陸電力送配電公式「電力メーター情報発信サービス申込システムへの不正アクセスおよび本人確認書類の情報漏洩について」（2026年12月9日）",
    "url": "https://www.rikuden.co.jp/nw_press/attach/26120901.pdf"
   }
  ],
  "state": "注意",
  "summary": "北陸電力送配電は2026年12月9日、電力メーター情報発信サービス（Bルートサービス）の申込システムへの不正アクセスにより、サービスに申し込んだ339名の本人確認書類が外部に漏洩したと発表しました。対象は2025年7月1日以降に申し込んだ顧客です。2026年12月3日に不正な申し込みがあったことから12月4日にシステムを停止し、ログ調査の結果、12月8日に情報漏洩を確認しました。現時点で当該システム以外への影響は確認されておらず、電力の安定供給に支障はないとしています。申込システムは停止中で、システム経由の新規申込は受け付けていません。",
  "title": "北陸電力送配電：Bルートサービス申込システムへの不正アクセスで339名の本人確認書類が漏洩",
  "translationStatus": {
   "en": {
    "action": "pending",
    "summary": "pending"
   },
   "ja": {
    "action": "original",
    "summary": "original"
   }
  },
  "translations": {
   "en": {},
   "ja": {
    "action": "情報が漏洩した顧客には個別に案内されています。不審な電話、メール、SMSなどが行われる可能性があるため、身に覚えのない連絡や不審な連絡を受けた場合は、リンクや添付ファイルを開かず、個人情報を入力しないでください。相談は北陸電力送配電ネットワークサービスセンター（0120-837119、終日）または警察等へ。本人確認書類の写しが対象のため、公的機関や電力会社を装って書類の再提出や個人情報の入力を求める連絡にも注意してください。",
    "summary": "北陸電力送配電は2026年12月9日、電力メーター情報発信サービス（Bルートサービス）の申込システムへの不正アクセスにより、サービスに申し込んだ339名の本人確認書類が外部に漏洩したと発表しました。対象は2025年7月1日以降に申し込んだ顧客です。2026年12月3日に不正な申し込みがあったことから12月4日にシステムを停止し、ログ調査の結果、12月8日に情報漏洩を確認しました。現時点で当該システム以外への影響は確認されておらず、電力の安定供給に支障はないとしています。申込システムは停止中で、システム経由の新規申込は受け付けていません。"
   }
  },
  "updatedAt": null,
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください"
 },
 {
  "action": "クレジットカード情報とログインパスワードの漏えいはないため、パスワード変更は必須ではありません。漏えいした可能性のある人には、カインズのメールアドレス（info@ma.cainz.com）から案内が送られ、メールアドレスの登録がない人にはダイレクトメールなどで順次案内されます。カインズを名乗る不審なメールに注意し、カインズからメールや電話、郵便、SMSでパスワードやクレジットカード情報を尋ねることはありません。ポイント残高や履歴に覚えのない変化がないか確認してください。問い合わせはカインズコンタクトセンター（0120-87-7111、10:00〜18:00、元日を除く）へ。CAINZ Reformの件はCAINZ Reformカスタマーサービスセンター（0120-88-5279、9:00〜18:00、日曜定休）も案内されています。",
  "attackType": "個人情報漏えい",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "cve": null,
  "cvss": null,
  "damage": "CAINZ Reform分17,127件：対象は2025年3月9日〜2026年12月5日に成約しCAINZ Reformで施工した顧客のうち事例紹介に承諾した人。項目はメールアドレス、会員番号、郵便番号、実施店舗コード、実施店舗、工事種別、施工事例（写真）、工事開始予定日、工事完了予定日、受注金額。これら以外の個人データ（氏名、住所、電話番号）、クレジットカード情報、施工図面の漏えいは未確認。会員管理システム分：会員番号のみ387,647件、会員番号とポイント履歴472件、会員番号・ポイント履歴・メールアドレス・氏名・住所・電話番号のいずれかまたは複数16件。クレジットカード情報とログインパスワードの漏えいはなし。本件に起因する不正利用・二次被害は現時点で未確認",
  "eventId": "manual:28849cb2bc6257fea7ea6ee7",
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "id": "28849cb2bc6257fea7ea6ee79b581000bfbbd2e41805774874a4ba1446b0a143",
  "occurredAt": "2026-12-05",
  "organization": "カインズ",
  "organizationReading": "かいんず",
  "publishedAt": "2026-12-10",
  "responseStatus": "公式情報の対処案内を確認",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "sourceUpdatedAt": null,
  "sources": [
   {
    "checkedAt": "2026-12-14",
    "name": "カインズ公式「第三者による不正アクセスに伴うお客様情報の漏えいに関するお詫びとお知らせ（第二報）」（2026年12月13日）",
    "url": "https://www.cainz.co.jp/news/19318/"
   },
   {
    "checkedAt": "2026-12-14",
    "name": "カインズ公式「第三者による不正アクセスに伴うお客様情報の漏えいに関するお詫びとお知らせ」（2026年12月10日）",
    "url": "https://www.cainz.co.jp/news/19269/"
   }
  ],
  "state": "注意",
  "summary": "カインズは2026年12月10日、リフォーム情報の掲載や相談受付を行うWebサイト「CAINZ Reform」が同年12月5日から7日の間に不正アクセスを受け、顧客情報17,127件が漏えいした可能性があると発表しました。続く調査で、2026年12月11日に、カインズ会員の情報を管理するシステムにも12月6日から8日の間に不正アクセスが行われていたことが判明し、同年12月13日の第二報で会員情報の一部が漏えいした可能性を公表しました。会員管理システム分は、会員番号のみ387,647件、会員番号とポイント履歴472件、会員番号・ポイント履歴・メールアドレス・氏名・住所・電話番号のいずれかまたは複数を含むもの16件です。クレジットカード情報とログインパスワードの漏えいはありません。本件に起因すると考えられる不正利用や二次被害は現時点で確認されていません。CAINZ Reformのシステムは2026年12月7日から緊急停止しています。",
  "title": "カインズ：CAINZ Reformと会員管理システムへの不正アクセスで顧客情報・会員情報が漏えいした可能性",
  "translationStatus": {
   "en": {
    "action": "pending",
    "summary": "pending"
   },
   "ja": {
    "action": "original",
    "summary": "original"
   }
  },
  "translations": {
   "en": {},
   "ja": {
    "action": "クレジットカード情報とログインパスワードの漏えいはないため、パスワード変更は必須ではありません。漏えいした可能性のある人には、カインズのメールアドレス（info@ma.cainz.com）から案内が送られ、メールアドレスの登録がない人にはダイレクトメールなどで順次案内されます。カインズを名乗る不審なメールに注意し、カインズからメールや電話、郵便、SMSでパスワードやクレジットカード情報を尋ねることはありません。ポイント残高や履歴に覚えのない変化がないか確認してください。問い合わせはカインズコンタクトセンター（0120-87-7111、10:00〜18:00、元日を除く）へ。CAINZ Reformの件はCAINZ Reformカスタマーサービスセンター（0120-88-5279、9:00〜18:00、日曜定休）も案内されています。",
    "summary": "カインズは2026年12月10日、リフォーム情報の掲載や相談受付を行うWebサイト「CAINZ Reform」が同年12月5日から7日の間に不正アクセスを受け、顧客情報17,127件が漏えいした可能性があると発表しました。続く調査で、2026年12月11日に、カインズ会員の情報を管理するシステムにも12月6日から8日の間に不正アクセスが行われていたことが判明し、同年12月13日の第二報で会員情報の一部が漏えいした可能性を公表しました。会員管理システム分は、会員番号のみ387,647件、会員番号とポイント履歴472件、会員番号・ポイント履歴・メールアドレス・氏名・住所・電話番号のいずれかまたは複数を含むもの16件です。クレジットカード情報とログインパスワードの漏えいはありません。本件に起因すると考えられる不正利用や二次被害は現時点で確認されていません。CAINZ Reformのシステムは2026年12月7日から緊急停止しています。"
   }
  },
  "updatedAt": "2026-12-13",
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください"
 },
 {
  "action": "パスワードは漏えいしていないため、パスワード変更は必須ではありません。ログアウトされた人は再度ログインして利用できます。記事一覧、プロフィール、外部サービスとの連携設定、メール通知の設定に身に覚えのない変更がないか確認してください。被害を受けた人のAPIキーと投稿用メールアドレスは無効化されています。はてなからの本件の連絡はcs@hatena.ne.jpから送られ、パスワードやクレジットカード情報を尋ねることはありません。便乗した不審なメールやメッセージのリンクを開いたり、パスワード等を入力したりしないでください。対象かどうか分からない場合は、はてなサポート窓口またはcs@hatena.ne.jpへ問い合わせてください。",
  "attackType": "個人情報漏えい",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "cve": null,
  "cvss": null,
  "damage": "2026年12月11日時点の最大見込み（区分間で重複あり）：通信に関する情報が読み取られたおそれ最大18,835名（対象か判定できない4,102名を含む。項目はログイン状態を保つための情報、接続元IPアドレス、アクセス先のURL）。なりすまし利用が確認された128名（従業員アカウント1つを含む）。従業員向け管理画面で閲覧された92名（アカウント登録情報、メールアドレスは含まない。うち2名は有料プランの契約・決済履歴、カード番号は含まない）。検索用データベースから下書き等を読み出された最大2,170名（下書き本文381件・200ブログ、下書き識別子約2,900件、公開済み記事80件。削除済み記事を含む）。確認された被害：ブログ記事の書き換え3名、記事の作成・削除や設定変更6名のアカウント、エクスポートによる記事データの持ち出し最大52名のブログ、はてなフォトライフ非公開フォルダの画像と閲覧用URL18名分、はてなブックマークの非公開ブックマーク等最大7名分。パスワードとクレジットカード番号は含まれていない。有料プランの契約・決済の不正利用は未確認。予防的ログアウト79,574名（全員が漏えい対象ではない）",
  "eventId": "manual:79d4f7977bde8d45de4ca42e",
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "id": "79d4f7977bde8d45de4ca42ea968bb09b6e70ca79e2a1179452c540932857ab0",
  "occurredAt": "2026-12-06",
  "organization": "はてな（はてなブログ）",
  "organizationReading": "はてな",
  "publishedAt": "2026-12-11",
  "responseStatus": "公式情報の対処案内を確認",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "sourceUpdatedAt": null,
  "sources": [
   {
    "url": "https://hatena-announce.hatenastaff.com/entry/2026/12/11/163000",
    "name": "「はてなブログ」の脆弱性を悪用した不正アクセスによる、当社サービスにおける情報漏えいおよびアカウントの不正利用に関するお詫びとご報告（2026年12月11日16:30）",
    "checkedAt": "2026-12-14"
   }
  ],
  "state": "注意",
  "summary": "はてなは2026年12月11日、「はてなブログ」の外部URLの内容を取得する機能（ブログカードなど）の脆弱性を悪用した不正アクセスにより、利用者のログイン状態を保つための情報などが読み取られ、128名のアカウントが第三者になりすまして利用されたと発表しました。2026年12月6日23時33分ごろから不正アクセスが始まり、通信に関する情報（接続元IPアドレス、アクセス先のURL、一部URLに含まれたログイン状態を保つための情報）が読み取られたおそれのある人は最大18,835名です。パスワードとクレジットカード番号は読み取られていません。はてなは情報が読み取られたおそれのある利用者を予防的にログアウトさせ、読み取られたログイン状態の情報はすでに使えない状態にしています。脆弱性は2026年12月8日に修正され、機能は同日に再開しています。有料プランの契約・決済の不正利用は確認されていません。調査は継続中です。",
  "title": "はてな「はてなブログ」：外部URL取得機能の脆弱性悪用で最大18,835名の通信情報が読み取られたおそれ、128名がなりすまし被害",
  "translationStatus": {
   "en": {
    "action": "pending",
    "summary": "pending"
   },
   "ja": {
    "action": "original",
    "summary": "original"
   }
  },
  "translations": {
   "en": {},
   "ja": {
    "action": "パスワードは漏えいしていないため、パスワード変更は必須ではありません。ログアウトされた人は再度ログインして利用できます。記事一覧、プロフィール、外部サービスとの連携設定、メール通知の設定に身に覚えのない変更がないか確認してください。被害を受けた人のAPIキーと投稿用メールアドレスは無効化されています。はてなからの本件の連絡はcs@hatena.ne.jpから送られ、パスワードやクレジットカード情報を尋ねることはありません。便乗した不審なメールやメッセージのリンクを開いたり、パスワード等を入力したりしないでください。対象かどうか分からない場合は、はてなサポート窓口またはcs@hatena.ne.jpへ問い合わせてください。",
    "summary": "はてなは2026年12月11日、「はてなブログ」の外部URLの内容を取得する機能（ブログカードなど）の脆弱性を悪用した不正アクセスにより、利用者のログイン状態を保つための情報などが読み取られ、128名のアカウントが第三者になりすまして利用されたと発表しました。2026年12月6日23時33分ごろから不正アクセスが始まり、通信に関する情報（接続元IPアドレス、アクセス先のURL、一部URLに含まれたログイン状態を保つための情報）が読み取られたおそれのある人は最大18,835名です。パスワードとクレジットカード番号は読み取られていません。はてなは情報が読み取られたおそれのある利用者を予防的にログアウトさせ、読み取られたログイン状態の情報はすでに使えない状態にしています。脆弱性は2026年12月8日に修正され、機能は同日に再開しています。有料プランの契約・決済の不正利用は確認されていません。調査は継続中です。"
   }
  },
  "updatedAt": null,
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください"
 },
 {
  "action": "パスワードとクレジットカード番号は対象外のため、パスワード変更は必須ではありません。対象のサービスに申し込んだ覚えがある人は、東京ディズニーリゾートや関係先を名乗る不審なメール・電話・SMSに注意し、心当たりのない連絡のリンクを開いたり個人情報を伝えたりしないでください。確認は東京ディズニーリゾート公式サイトから行ってください。パークチケットの購入やディズニーホテルの予約など、eventosを利用していないサービスだけを使った人は対象外とされています。問い合わせはbravesoftのeventosお問い合わせ窓口（https://eventos.tokyo/inquiry/、10時から19時、土日・祝日を除く）です。",
  "attackType": "個人情報漏えい",
  "confirmation": "公式一次情報を確認（2026年12月14日に東京ディズニーリゾート公式ページとオリエンタルランド公式PDFで直接確認。PDFの日付は2026年12月12日、東京ディズニーリゾートのページ本文に発表日の表示はない。2026年12月12日以降の続報・第二報は同日時点で確認できなかった）。一般向け選定条件を満たす記事",
  "cve": null,
  "cvss": null,
  "damage": "ディズニー側の対象件数と情報項目は調査中・未公表（漏えいの可能性）。eventos全体は約198万件（bravesoftの2026年12月11日発表、利用企業74社分）で、ディズニー側の件数ではない。クレジットカード番号とパスワードはbravesoftで保持されておらず流出なしを確認",
  "eventId": "manual:d7b68ff08aa674b13952c52f",
  "firstSeenAt": "2026-12-14T04:00:00.000Z",
  "id": "d7b68ff08aa674b13952c52f719ba235ab503c20919bf106b877cbf28421f2cb",
  "occurredAt": "2026-12-08",
  "organization": "オリエンタルランド・ミリアルリゾートホテルズ・舞浜リゾートライン（東京ディズニーリゾート）",
  "organizationReading": "おりえんたるらんど",
  "publishedAt": "2026-12-12",
  "responseStatus": "公式情報の対処案内を確認",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "sourceUpdatedAt": null,
  "sources": [
   {
    "checkedAt": "2026-12-14",
    "name": "東京ディズニーリゾート公式「外部委託先のサービスへの不正アクセスによる個人情報漏えいの可能性に関するお詫びとお知らせ」（オリエンタルランド・ミリアルリゾートホテルズ・舞浜リゾートライン、2026年12月12日）",
    "url": "https://www.tokyodisneyresort.jp/attention/20261212/"
   },
   {
    "checkedAt": "2026-12-14",
    "name": "オリエンタルランド公式PDF「外部委託先のサービスへの不正アクセスによる個人情報漏えいの可能性に関するお詫びとお知らせ」（2026年12月12日）",
    "url": "https://www.olc.co.jp/ja/news/news_olc/20261212_1/main/0/link/20261212.pdf"
   }
  ],
  "state": "注意",
  "summary": "オリエンタルランド、ミリアルリゾートホテルズ、舞浜リゾートラインの3社は2026年12月12日、東京ディズニーリゾートの一部コンテンツの予約管理等で利用していた外部サービス「eventos」（bravesoft提供）への不正アクセスにより、個人情報を含むお客様情報が外部に漏えいした可能性があると発表しました。2026年12月8日から9日の間に第三者がeventosのシステム管理者権限を不正に取得し、管理画面上のデータを閲覧・取得した可能性があり、12月10日にbravesoftで判明してオリエンタルランドへ通知されました。対象となる可能性があるのは、ファンダフル・ディズニー会員向けの一部サービス（ショー鑑賞席・鑑賞エリアの販売、グッズ抽選販売等）、「インディ・ジョーンズ・アドベンチャー：クリスタルスカルの魔宮」再開に伴う先行体験キャンペーン、S.S.コロンビア号ジュビリーガラ、ディズニー・フェアリーテイル・ウェディングの相談・見学WEB予約等、東京ディズニーシー・ホテルミラコスタのクリスマス期間限定セレブレーションセット、リゾートライナー貸切乗車券の抽選販売、ディズニー・ハロウィーン2026期間の着替えスペースなど、eventosを利用したコンテンツやサービスに申し込んだ方です。パークチケットの購入、ディズニー・プレミアアクセス、東京ディズニーリゾート・ショッピング、プライオリティ・シーティング、モバイルオーダー、ディズニーホテルやバケーションパッケージの予約、エントリー受付など、eventosを利用していないサービスは対象外とされています。ディズニー側の対象件数と漏えいした情報項目は調査中で、判明次第改めて知らせる予定です。eventos全体では、bravesoftの2026年12月11日発表で利用企業74社の会員情報約198万件が流出したおそれとされていますが、これは全体の件数で、ディズニー側の件数ではありません。クレジットカード番号とパスワードはbravesoftで保持されておらず、流出はないことが確認されています。3社のシステムへの不正アクセスの形跡や、個人情報の不正利用による二次被害は確認されていません。eventosを利用したサービスは2026年12月11日0時以降すべて停止しています。",
  "title": "東京ディズニーリゾート関連3社：外部サービス「eventos」への不正アクセスで個人情報が漏えいした可能性",
  "translationStatus": {
   "en": {
    "action": "pending",
    "summary": "pending"
   },
   "ja": {
    "action": "original",
    "summary": "original"
   }
  },
  "translations": {
   "en": {},
   "ja": {
    "action": "パスワードとクレジットカード番号は対象外のため、パスワード変更は必須ではありません。対象のサービスに申し込んだ覚えがある人は、東京ディズニーリゾートや関係先を名乗る不審なメール・電話・SMSに注意し、心当たりのない連絡のリンクを開いたり個人情報を伝えたりしないでください。確認は東京ディズニーリゾート公式サイトから行ってください。パークチケットの購入やディズニーホテルの予約など、eventosを利用していないサービスだけを使った人は対象外とされています。問い合わせはbravesoftのeventosお問い合わせ窓口（https://eventos.tokyo/inquiry/、10時から19時、土日・祝日を除く）です。",
    "summary": "オリエンタルランド、ミリアルリゾートホテルズ、舞浜リゾートラインの3社は2026年12月12日、東京ディズニーリゾートの一部コンテンツの予約管理等で利用していた外部サービス「eventos」（bravesoft提供）への不正アクセスにより、個人情報を含むお客様情報が外部に漏えいした可能性があると発表しました。2026年12月8日から9日の間に第三者がeventosのシステム管理者権限を不正に取得し、管理画面上のデータを閲覧・取得した可能性があり、12月10日にbravesoftで判明してオリエンタルランドへ通知されました。対象となる可能性があるのは、ファンダフル・ディズニー会員向けの一部サービス（ショー鑑賞席・鑑賞エリアの販売、グッズ抽選販売等）、「インディ・ジョーンズ・アドベンチャー：クリスタルスカルの魔宮」再開に伴う先行体験キャンペーン、S.S.コロンビア号ジュビリーガラ、ディズニー・フェアリーテイル・ウェディングの相談・見学WEB予約等、東京ディズニーシー・ホテルミラコスタのクリスマス期間限定セレブレーションセット、リゾートライナー貸切乗車券の抽選販売、ディズニー・ハロウィーン2026期間の着替えスペースなど、eventosを利用したコンテンツやサービスに申し込んだ方です。パークチケットの購入、ディズニー・プレミアアクセス、東京ディズニーリゾート・ショッピング、プライオリティ・シーティング、モバイルオーダー、ディズニーホテルやバケーションパッケージの予約、エントリー受付など、eventosを利用していないサービスは対象外とされています。ディズニー側の対象件数と漏えいした情報項目は調査中で、判明次第改めて知らせる予定です。eventos全体では、bravesoftの2026年12月11日発表で利用企業74社の会員情報約198万件が流出したおそれとされていますが、これは全体の件数で、ディズニー側の件数ではありません。クレジットカード番号とパスワードはbravesoftで保持されておらず、流出はないことが確認されています。3社のシステムへの不正アクセスの形跡や、個人情報の不正利用による二次被害は確認されていません。eventosを利用したサービスは2026年12月11日0時以降すべて停止しています。"
   }
  },
  "updatedAt": null,
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください"
 }
];

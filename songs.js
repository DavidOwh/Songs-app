// ============================================================
// SONGS DATABASE
// Add more songs by copying the pattern below.
// dialect: "hokkien" | "cantonese" | "mandarin"
// theme:   "praise" | "worship" | "gospel" | "comfort" | "prayer"
// verses: array of { label, text, isChorus (optional) }
// ============================================================

const SONGS = [

  // ==================== HOKKIEN ====================
  {
    id: 1,
    title: "天父我要归向你",
    titleEn: "Heavenly Father I Return to You",
    dialect: "hokkien",
    theme: "gospel",
    verses: [
      {
        label: "第一节 Verse 1",
        text: "天父我要归向你，\n离开罪恶的生涯，\n我知影你的慈悲，\n无限量的恩典大。"
      },
      {
        label: "副歌 Chorus",
        text: "哦，天父，哦，天父，\n我今归向你，\n用你的慈爱接纳我，\n永远不离弃。",
        isChorus: true
      },
      {
        label: "第二节 Verse 2",
        text: "天父我今来到你，\n带着破碎的心灵，\n求你用慈爱医治，\n使我生命有盼望。"
      }
    ]
  },
  {
    id: 2,
    title: "主啊，我爱祢",
    titleEn: "Lord I Love You",
    dialect: "hokkien",
    theme: "worship",
    verses: [
      {
        label: "第一节 Verse 1",
        text: "主啊我爱祢，\n我的心归向祢，\n祢是我生命的倚靠，\n是我灵魂的安慰。"
      },
      {
        label: "副歌 Chorus",
        text: "我爱祢，我爱祢，\n主耶稣，我爱祢，\n祢的恩典深过海洋，\n祢的慈爱高过天。",
        isChorus: true
      },
      {
        label: "第二节 Verse 2",
        text: "主啊我信祢，\n祢的话语是真实，\n无论顺境或逆境，\n祢都与我同在。"
      }
    ]
  },
  {
    id: 3,
    title: "感谢主的恩典",
    titleEn: "Thank You Lord for Your Grace",
    dialect: "hokkien",
    theme: "praise",
    verses: [
      {
        label: "第一节 Verse 1",
        text: "感谢主的恩典，\n感谢主的慈爱，\n每一天都是祢所赐，\n我要来感谢祢。"
      },
      {
        label: "副歌 Chorus",
        text: "感谢主，感谢主，\n荣耀归于祢，\n我要一生颂赞祢的名，\n直到永永远远。",
        isChorus: true
      }
    ]
  },
  {
    id: 4,
    title: "耶稣是我的救主",
    titleEn: "Jesus is My Saviour",
    dialect: "hokkien",
    theme: "gospel",
    verses: [
      {
        label: "第一节 Verse 1",
        text: "耶稣是我的救主，\n祂爱我无条件，\n在十字架上受苦，\n为我担当罪孽。"
      },
      {
        label: "副歌 Chorus",
        text: "耶稣，耶稣，\n祢是我的救主，\n我的生命属于祢，\n永远永远。",
        isChorus: true
      },
      {
        label: "第二节 Verse 2",
        text: "因祂的宝血洗净，\n我的罪得赦免，\n今日我来接受祂，\n作我生命的主。"
      }
    ]
  },
  {
    id: 5,
    title: "主的安慰",
    titleEn: "The Comfort of the Lord",
    dialect: "hokkien",
    theme: "comfort",
    verses: [
      {
        label: "第一节 Verse 1",
        text: "当我心中忧愁时，\n主的平安临到我，\n祂用温柔的声音，\n对我说不要惧怕。"
      },
      {
        label: "副歌 Chorus",
        text: "主安慰我，主扶持我，\n在我软弱的时候，\n祂的膀臂环抱我，\n给我力量向前行。",
        isChorus: true
      }
    ]
  },
  {
    id: 6,
    title: "求主引领我",
    titleEn: "Lord Lead Me",
    dialect: "hokkien",
    theme: "prayer",
    verses: [
      {
        label: "第一节 Verse 1",
        text: "主啊，求祢引领我，\n走在祢所定的路，\n我愿跟随祢脚步，\n一步一步向前走。"
      },
      {
        label: "副歌 Chorus",
        text: "引领我，引领我，\n主啊引领我，\n直到见祢面的那日，\n永远与祢同在。",
        isChorus: true
      },
      {
        label: "第二节 Verse 2",
        text: "当我迷失方向时，\n求主光照我的路，\n祢的话语是明灯，\n照亮我的每一步。"
      }
    ]
  },

  // ==================== CANTONESE ====================
  {
    id: 7,
    title: "颂赞主恩",
    titleEn: "Praise His Grace",
    dialect: "cantonese",
    theme: "praise",
    verses: [
      {
        label: "第一节 Verse 1",
        text: "颂赞主恩深，\n感谢救赎情，\n宝血洗我心，\n罪污得洁净。"
      },
      {
        label: "副歌 Chorus",
        text: "颂赞主，颂赞主，\n万民颂赞祢，\n荣耀权能归于主，\n永世无穷尽。",
        isChorus: true
      },
      {
        label: "第二节 Verse 2",
        text: "岁月虽流逝，\n主恩永不变，\n伴我走天路，\n直至见主面。"
      }
    ]
  },
  {
    id: 8,
    title: "我心颂扬主",
    titleEn: "My Heart Magnifies the Lord",
    dialect: "cantonese",
    theme: "worship",
    verses: [
      {
        label: "第一节 Verse 1",
        text: "我心颂扬主，\n因祢恩典多，\n清晨与黄昏，\n祢慈爱看顾。"
      },
      {
        label: "副歌 Chorus",
        text: "颂扬主，颂扬主，\n我心颂扬主，\n今生与来生，\n永远赞美祢。",
        isChorus: true
      },
      {
        label: "第二节 Verse 2",
        text: "祢是我的力，\n我的盾与靠，\n风浪中保守，\n恩手不放开。"
      }
    ]
  },
  {
    id: 9,
    title: "耶稣爱我我知道",
    titleEn: "Jesus Loves Me This I Know",
    dialect: "cantonese",
    theme: "gospel",
    verses: [
      {
        label: "第一节 Verse 1",
        text: "耶稣爱我我知道，\n因有圣经告诉我，\n凡小孩子属乎祂，\n我们软弱祂强壮。"
      },
      {
        label: "副歌 Chorus",
        text: "主耶稣爱我，\n主耶稣爱我，\n主耶稣爱我，\n有圣经告诉我。",
        isChorus: true
      },
      {
        label: "第二节 Verse 2",
        text: "耶稣降世为爱我，\n洗清我一切罪过，\n并要在天开门路，\n使我进入住那里。"
      }
    ]
  },
  {
    id: 10,
    title: "主恩够我用",
    titleEn: "His Grace is Sufficient",
    dialect: "cantonese",
    theme: "comfort",
    verses: [
      {
        label: "第一节 Verse 1",
        text: "人生路漫长，\n艰辛多风霜，\n主恩够我用，\n日日得力量。"
      },
      {
        label: "副歌 Chorus",
        text: "主恩够，主恩够，\n无论何境况，\n祂的恩典够我用，\n感谢主慈爱。",
        isChorus: true
      },
      {
        label: "第二节 Verse 2",
        text: "软弱无力时，\n主手来扶持，\n恩典如甘霖，\n润泽我心灵。"
      }
    ]
  },
  {
    id: 11,
    title: "求主垂听我祷告",
    titleEn: "Lord Hear My Prayer",
    dialect: "cantonese",
    theme: "prayer",
    verses: [
      {
        label: "第一节 Verse 1",
        text: "主啊，我来到祢面前，\n带着我的忧虑与愁烦，\n求祢垂听我的祷告，\n赐我平安与力量。"
      },
      {
        label: "副歌 Chorus",
        text: "垂听我，垂听我，\n主啊垂听我，\n祢的恩典够我用，\n祢的慈爱不改变。",
        isChorus: true
      }
    ]
  },
  {
    id: 12,
    title: "荣耀归于主",
    titleEn: "Glory to the Lord",
    dialect: "cantonese",
    theme: "praise",
    verses: [
      {
        label: "第一节 Verse 1",
        text: "荣耀归于主，\n万有都颂赞，\n天地齐欢唱，\n祢名永尊崇。"
      },
      {
        label: "副歌 Chorus",
        text: "荣耀，荣耀，\n归于主荣耀，\n今生与永世，\n我们赞美祢。",
        isChorus: true
      },
      {
        label: "第二节 Verse 2",
        text: "全心来敬拜，\n全力来赞美，\n谢主大恩典，\n拯救我灵魂。"
      }
    ]
  },

  // ==================== MANDARIN ====================
  {
    id: 13,
    title: "活在主爱中",
    titleEn: "Living in His Love",
    dialect: "mandarin",
    theme: "worship",
    verses: [
      {
        label: "第一节 Verse 1",
        text: "活在主爱中，\n每天都蒙恩，\n清晨主赐新，\n夜晚祂守护。"
      },
      {
        label: "副歌 Chorus",
        text: "活在主爱中，\n何等的喜乐，\n无论顺与逆，\n主爱永不变。",
        isChorus: true
      },
      {
        label: "第二节 Verse 2",
        text: "主爱何广大，\n深过海洋深，\n高过天穹高，\n无法测量清。"
      }
    ]
  },
  {
    id: 14,
    title: "奇异恩典",
    titleEn: "Amazing Grace",
    dialect: "mandarin",
    theme: "gospel",
    verses: [
      {
        label: "第一节 Verse 1",
        text: "奇异恩典何等甘甜，\n我罪已得赦免，\n前我失丧今被寻回，\n瞎眼今得看见。"
      },
      {
        label: "第二节 Verse 2",
        text: "如此恩典教我敬畏，\n使我心得安慰，\n初信之时蒙恩何重，\n至今恩仍长垂。"
      },
      {
        label: "第三节 Verse 3",
        text: "历尽危险、网罗、困苦，\n我蒙恩得安然，\n恩典领我安然渡过，\n回归天家团圆。"
      },
      {
        label: "副歌 Chorus",
        text: "奇异恩典，\n何等甘甜，\n我罪已得赦免，\n感谢主恩典，\n感谢主慈爱。",
        isChorus: true
      }
    ]
  },
  {
    id: 15,
    title: "赞美主",
    titleEn: "Praise the Lord",
    dialect: "mandarin",
    theme: "praise",
    verses: [
      {
        label: "第一节 Verse 1",
        text: "赞美主，赞美主，\n赞美神的羔羊，\n祂担当我一切的罪，\n赐我平安和希望。"
      },
      {
        label: "副歌 Chorus",
        text: "赞美主，赞美主，\n赞美主耶稣，\n我要一生赞美主，\n直到永永远远。",
        isChorus: true
      },
      {
        label: "第二节 Verse 2",
        text: "赞美主，赞美主，\n赞美复活的王，\n祂从死里复活得胜，\n赐我永生的盼望。"
      }
    ]
  },
  {
    id: 16,
    title: "你是我的避难所",
    titleEn: "You Are My Refuge",
    dialect: "mandarin",
    theme: "comfort",
    verses: [
      {
        label: "第一节 Verse 1",
        text: "你是我的避难所，\n每逢患难你保护我，\n你用欢呼的歌声，\n四面环绕保护我。"
      },
      {
        label: "副歌 Chorus",
        text: "我靠你刚强，\n我在你里面安居，\n你是我的力量，\n我永远信靠你。",
        isChorus: true
      }
    ]
  },
  {
    id: 17,
    title: "与主同行",
    titleEn: "Walking with the Lord",
    dialect: "mandarin",
    theme: "worship",
    verses: [
      {
        label: "第一节 Verse 1",
        text: "与主同行何等喜乐，\n祂是我的牧者，\n引我走过死荫幽谷，\n赐我平安与喜乐。"
      },
      {
        label: "副歌 Chorus",
        text: "与主同行，与主同行，\n何等的蒙福，\n今生与来世，\n永远与主同行。",
        isChorus: true
      },
      {
        label: "第二节 Verse 2",
        text: "祂的话语是我明灯，\n照亮我的脚步，\n无论在何地方，\n主的同在是我力量。"
      }
    ]
  },
  {
    id: 18,
    title: "主祷文",
    titleEn: "The Lord's Prayer",
    dialect: "mandarin",
    theme: "prayer",
    verses: [
      {
        label: "第一节 Verse 1",
        text: "我们在天上的父，\n愿人都尊祢的名为圣，\n愿祢的国降临，\n愿祢的旨意行在地上。"
      },
      {
        label: "第二节 Verse 2",
        text: "如同行在天上，\n我们日用的饮食，\n今日赐给我们，\n免我们的债如同我们。"
      },
      {
        label: "第三节 Verse 3",
        text: "免了人的债，\n不叫我们遇见试探，\n救我们脱离凶恶，\n因为国度权柄荣耀。"
      },
      {
        label: "副歌 Chorus",
        text: "都是祢的，\n直到永远，\n阿们，阿们，\n愿荣耀归于神。",
        isChorus: true
      }
    ]
  }

];

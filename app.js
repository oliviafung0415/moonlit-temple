const STORE_KEY='yuetLoShrine.v2',p=s=>s.split('｜');
const categoryData={
 identity:{label:'基本條件',hint:'身份與現實條件皆可自由選擇，也可以完全不設限制。',groups:{'性別與身份':p('女性｜男性｜非二元性別｜跨性別者｜性別不限｜性傾向相容｜單身｜離婚後單身｜喪偶後單身｜已有子女亦可｜沒有子女'),'年齡與地點':p('年齡相近｜年長一些｜年輕一些｜年齡不限｜同一城市｜接受異地戀｜不接受異地戀｜願意搬遷｜文化背景相近｜跨文化關係亦可'),'背景條件':p('語言相通｜多語能力｜教育程度相近｜學歷不限｜職業穩定｜行業不限｜宗教信仰相近｜信仰不同亦能尊重｜移居規劃相容')}},
 appearance:{label:'外貌吸引',hint:'有外貌偏好並不代表評價一個人的價值。請分辨自然吸引與外界標準。',groups:{'身高與體態':p('身高相近｜比我高｜比我矮｜160–169 公分｜170–179 公分｜身高約 180 公分｜180 公分以上｜身高不限｜纖細身形｜勻稱身形｜健壯身形｜肌肉線條｜寬闊肩膀｜豐滿身形｜柔軟圓潤｜高挑修長｜體態不限'),'臉型與輪廓':p('五官有特色｜圓臉｜鵝蛋臉｜長臉｜方臉｜心形臉｜輪廓分明｜下顎線清楚｜五官柔和｜五官立體｜娃娃臉｜成熟面容｜臉型不限'),'眼睛與眉毛':p('單眼皮｜雙眼皮｜內雙眼皮｜大眼睛｜細長眼睛｜深邃眼睛｜笑眼｜眼神溫柔｜眼神明亮｜長睫毛｜濃眉｜自然眉型｜戴眼鏡｜眼睛特徵不限'),'頭髮與造型':p('短髮｜中長髮｜長髮｜直髮｜微捲髮｜自然捲髮｜黑髮｜棕色頭髮｜染髮亦可｜髮量豐厚｜俐落髮型｜自然隨性｜光頭或剃髮亦可｜髮型不限'),'其他特徵':p('笑容好看｜有酒窩｜有雀斑｜有痣｜鼻形好看｜唇形好看｜牙齒整潔｜有鬍鬚｜無鬍鬚｜膚色白皙｜健康膚色｜膚色不限｜手部好看｜腿部修長｜聲音好聽｜氣味舒服｜整潔衛生｜有刺青亦可｜沒有刺青｜有穿孔亦可'),'氣質風格':p('有親和力｜斯文氣質｜陽光氣質｜沉穩氣質｜文藝氣質｜知性氣質｜運動風格｜簡約穿著｜正式俐落｜時尚有個性｜自然不做作｜有眼緣即可')}},
 personality:{label:'性格個性',hint:'選擇讓你心動的個性與相處方式。生肖、星座和人格分類僅供描述偏好，不代表一個人的實際性格。',groups:{'個性氣質':p('內向｜外向｜內外向平衡｜沉靜穩重｜活潑有朝氣｜認真踏實｜懂得幽默｜能隨時逗我開心｜專情｜耐心｜善良｜有同理心｜有自信｜謙遜｜樂觀｜溫柔｜果斷'),'思考行動':p('獨立自主｜好奇心強｜富有創意｜願意冒險｜可靠守信｜慷慨大方｜有彈性｜浪漫｜務實｜有領導能力｜喜歡共同決定｜有自己的原則｜願意嘗試新事物｜保有個人空間'),'MBTI 十六型':p('INTJ 建築師型｜INTP 邏輯學家型｜ENTJ 指揮官型｜ENTP 辯論家型｜INFJ 提倡者型｜INFP 調停者型｜ENFJ 主人公型｜ENFP 競選者型｜ISTJ 物流師型｜ISFJ 守衛者型｜ESTJ 總經理型｜ESFJ 執政官型｜ISTP 鑑賞家型｜ISFP 探險家型｜ESTP 企業家型｜ESFP 表演者型｜MBTI 不限'),'十二星座':p('牡羊座｜金牛座｜雙子座｜巨蟹座｜獅子座｜處女座｜天秤座｜天蠍座｜射手座｜摩羯座｜水瓶座｜雙魚座｜星座不限'),'動物型人格':p('忠誠犬系｜獨立貓系｜沉著狼系｜溫柔鹿系｜活潑兔系｜可靠熊系｜聰慧狐狸系｜陽光金毛系｜安靜黑貓系｜自由飛鳥系｜守護獅子系｜療癒水豚系'),'日系漫畫角色氣質':p('熱血直率型｜冷靜智謀型｜溫柔治癒型｜外冷內熱型｜傲嬌反差型｜天然純真型｜神秘寡言型｜陽光元氣型｜可靠前輩型｜忠誠守護型｜優雅貴氣型｜慵懶隨性型｜表面玩世不恭、內心認真｜看似柔弱、內心堅定'),'其他人格線索':p('安全型依附｜願意建立安全依附｜九型一號改革型｜九型二號助人型｜九型三號成就型｜九型四號自我型｜九型五號研究型｜九型六號忠誠型｜九型七號活躍型｜九型八號領袖型｜九型九號和平型｜高開放性｜高責任感｜高親和性｜情緒穩定')}},
 emotional:{label:'情緒成熟',hint:'健康關係不是永遠平靜，而是願意理解、負責與修復。',groups:{'自我覺察':p('能理解自己的情緒｜願意表達感受｜情緒穩定｜願意展現脆弱｜能獨立調節情緒｜健康面對壓力｜了解依附模式｜有創傷覺察｜尊重心理健康｜願意接受心理諮商'),'責任修復':p('願意接受意見｜能為行為負責｜會真誠道歉｜衝突後願意修復｜不以沉默懲罰｜能管理嫉妒｜能管理憤怒｜願意提供安全感｜關心但不控制')}},
 communication:{label:'溝通方式',hint:'想像真實日常中的聯絡頻率、衝突處理與表達方式。',groups:{'日常聯絡':p('喜歡每天傳訊息｜不需要頻繁傳訊息｜喜歡通電話｜喜歡視訊通話｜主動分享日常｜重要事情主動告知｜計畫改變會通知｜定期關係對話'),'表達聆聽':p('直接坦白｜溫和婉轉｜能談困難話題｜先聆聽不急著解決｜會表達感謝｜會給予肯定｜願意說出愛意｜不要求猜心｜能談金錢｜能談親密關係｜清楚表達界線｜尊重拒絕'),'衝突處理':p('衝突時不消失｜冷靜後再談｜當天處理｜一至兩天內再談｜不翻舊帳｜不人身攻擊｜重視理解而非輸贏｜共同尋找方法')}},
 relationship:{label:'愛情相處',hint:'選擇希望如何一起生活與相愛。',groups:{'愛的表達':p('肯定言語｜服務行動｜禮物心意｜相處時間｜身體接觸｜浪漫驚喜｜重視紀念日｜公開表達愛意｜私下表達愛意｜心情低落時願意陪伴談心｜能引導彼此樂觀看待挫折'),'相處節奏':p('經常約會｜每週固定相處｜分享生活小事｜保有獨立生活｜各自保有朋友｜各自保有興趣｜關係公開｜關係低調｜承諾步調較快｜承諾步調較慢｜順其自然'),'共同責任':p('共同作決定｜情緒勞動平衡｜主動做家務｜家務公平分擔｜尊重手機隱私｜專一共識｜協調不同需要｜支持個人成長')}},
 intimacy:{label:'親密關係',hint:'此區完全選填，內容只儲存在你的瀏覽器。',groups:{'親密與同意':p('重視親密契合｜親密頻率相容｜非性接觸亦重要｜坦白溝通喜好｜重視明確同意｜尊重拒絕｜同意可以撤回｜願意面對慾望差異｜身體接觸需求相容'),'健康私隱':p('接受性健康檢查｜共同承擔避孕｜尊重生育健康｜保護私密內容｜專一界線有共識｜不以親密控制對方')}},
 lifestyle:{label:'日常生活',hint:'長期關係由平凡日常組成，選擇真正需要的相容性。',groups:{'作息居家':p('早睡早起｜晚睡晚起｜作息可協調｜工作時間規律｜接受輪班｜重視整潔｜生活隨性｜分擔烹飪｜飲食習慣相近｜素食相容'),'健康習慣':p('固定運動｜偶爾運動｜不要求運動｜不吸菸｜可接受吸菸｜不使用娛樂性藥物｜不沉迷賭博｜適量飲酒｜不飲酒｜重視身心健康'),'休閒環境':p('喜歡旅行｜戶外活動｜喜歡宅在家｜喜歡夜生活｜喜歡遊戲｜控制螢幕時間｜城市生活｜鄉郊生活｜安靜的家｜熱鬧的家｜喜歡動物｜願意養寵物｜重視環保｜守時｜喜歡計畫｜喜歡即興')}},
 finance:{label:'工作金錢',hint:'收入條件完全選填，請按自己的生活需要與價值觀作選擇。',groups:{'工作態度':p('有事業企圖心｜重視工作生活平衡｜有份穩定工作｜收入穩定｜月薪 50K 或以上｜接受自由工作｜接受轉換跑道｜支持彼此事業｜工作時間相容｜討論職涯規劃'),'金錢觀念':p('消費觀相近｜擅長理財｜有儲蓄習慣｜債務透明｜投資觀相容｜經濟獨立｜共同分擔開支｜各自管理金錢｜共同帳戶｜家庭支援透明｜生活水準相近｜奢侈消費有共識｜願意一起為旅行花費｜共同編列預算｜財務誠實｜有退休規劃')}},
 family:{label:'家庭社交',hint:'沒有唯一正確模式，重點是彼此能否尊重並協調。',groups:{'原生家庭':p('和家人關係融洽｜與家人親近｜與家人保持距離｜家庭聚會相容｜與父母界線清楚｜照顧年長父母｜親屬金錢透明｜姻親期待相容｜尊重不同家庭｜重視節日傳統｜重大決定不受家庭控制'),'朋友社交':p('朋友圈相容｜社交頻率相近｜接受異性朋友｜認識彼此朋友｜喜歡招待朋友｜偏好私人生活｜不公開伴侶私事｜平衡伴侶與朋友')}},
 future:{label:'婚姻未來',hint:'知道方向是否相容，能避免兩個人走向不同終點。',groups:{'婚姻孩子':p('有結婚意願｜不以結婚為必要｜一至三年內結婚｜三至五年內結婚｜想要孩子｜不想要孩子｜尚未決定｜一個孩子｜兩個孩子｜三個以上孩子｜接受領養｜接受生殖醫療｜育兒理念相近｜公平分擔育兒'),'長期規劃':p('願意一起打拼未來生活｜一起探索世界美食｜居住規劃相容｜希望租屋｜希望購屋｜接受移居｜不希望長期異地｜協調事業取捨｜教育理念相近｜孩子宗教安排相容｜照護責任相容｜退休想像相近｜長期目標相近')}},
 values:{label:'價值世界觀',hint:'不必完全相同，但需要足夠的尊重、誠實與相容。',groups:{'核心價值':p('誠實｜忠誠｜慈悲｜善良｜平等｜尊重差異｜重視承諾｜有責任感｜願意原諒｜有原則亦有彈性｜尊重不同意見'),'世界觀':p('性別角色平等｜尊重多元性別｜宗教靈性相容｜政治立場相容｜尊重文化傳統｜關心環境｜有社會責任感｜金錢觀健康｜重視成長｜熱愛學習｜尊重服務人員｜善待動物')}},
 boundaries:{label:'安全界線',hint:'選擇明確無法接受的行為。安全與同意不是需要妥協的偏好。',groups:{'暴力控制':p('任何身體暴力｜性壓迫或勉強｜情緒操控｜威脅恐嚇｜控制衣著｜限制交友｜檢查手機｜控制金錢｜過度嫉妒｜監控位置｜孤立伴侶'),'欺瞞不尊重':p('反覆說謊｜出軌｜羞辱貶低｜辱罵｜沉默懲罰｜拒絕負責｜總責怪前任｜猛烈追求後操控｜忽視同意｜歧視仇恨言論'),'責任安全':p('成癮卻拒絕求助｜虐待他人或動物｜危險駕駛｜重大財務隱瞞｜拒絕尊重界線｜以自我傷害威脅｜散播私密內容')}}
};
categoryData.personality.groups['十二生肖']=p('鼠｜牛｜虎｜兔｜龍｜蛇｜馬｜羊｜猴｜雞｜狗｜豬｜生肖不限');
categoryData.personality.groups['相處中的具體表現']=p('答應的事情會做到｜不懂時願意坦白承認｜能欣賞別人的優點｜不拿伴侶與別人比較｜願意為共同計畫做準備｜有幽默感但不取笑別人｜對陌生人也有禮貌｜遇到變化能一起想辦法｜有主見也聽得進意見｜記得我提過的小事｜願意分享自己的想法｜能自在接受彼此不同');
categoryData.emotional.groups['低落與爭執時']=p('先詢問我需要陪伴還是建議｜忙碌時會說明何時再回覆｜需要冷靜時約好再談時間｜道歉後願意調整行為｜能說明感受而不責怪對方｜不在他人面前讓我難堪｜願意一起慶祝小小進步｜壓力大時仍尊重我的界線');
categoryData.lifestyle.groups['一起生活的小細節']=p('出門前願意一起安排路線｜用完東西會放回原位｜注意共同空間的整潔｜願意輪流安排約會｜願意分擔照顧寵物｜尊重彼此的睡眠時間｜外出聚會會先溝通安排｜願意一起學習新技能');
// Keep the original selection keys so saved wishes and edits survive label changes.
const addedChoices = (category, group, choices) => {
  const groups = categoryData[category].groups;
  groups[group] = [...new Set([...(groups[group] || []), ...p(choices)])];
};
addedChoices('identity', '年齡與地點', '同一國家｜本地人｜外地人｜外國人｜同一地區｜願意定期見面');
addedChoices('identity', '背景條件', '高中或中學學歷｜職業教育或技術文憑｜專科或副學士學位｜高級文憑｜大學學位｜碩士學位｜博士學位｜專業資格｜自學成才');
const identityGroups = categoryData.identity.groups;
const career = identityGroups['背景條件'].filter(item => ['職業穩定', '行業不限'].includes(item));
identityGroups['背景條件'] = identityGroups['背景條件'].filter(item => !career.includes(item));
identityGroups['職業與工作型態'] = [...career, ...p('白領｜藍領｜公務員｜上班族｜全職工作｜兼職工作｜在家工作｜混合辦公｜輪班工作｜自由工作者｜接案工作｜自僱人士｜創業者｜企業主／老闆｜家族企業｜學生｜退休人士')];
addedChoices('identity', '行業與職務', '教育｜醫療與護理｜法律｜金融與會計｜科技與資訊｜工程與建築｜設計與創意｜藝術與表演｜媒體與傳播｜行銷與公關｜零售與銷售｜餐飲與酒店｜旅遊與航空｜運輸與物流｜技術工藝｜社會服務｜科研與學術｜公務與公共服務｜體育與健身｜美容與時尚｜農業與園藝｜行政與人事｜製造業');
addedChoices('appearance', '臉型與輪廓', '犬系臉｜貓系臉｜狐狸系臉｜蛇系臉｜兔系臉｜鹿系臉｜狼系臉｜熊系臉｜小臉｜柔和圓潤的輪廓｜眉眼有英氣');
addedChoices('appearance', '眼睛與眉毛', '杏眼｜丹鳳眼｜眼尾微挑｜眼尾微垂｜眉眼深邃｜平眉｜劍眉｜細眉');
addedChoices('appearance', '頭髮與造型', '中分｜側分｜三七分｜齊瀏海｜空氣瀏海｜八字瀏海｜眉上瀏海｜側掃瀏海｜沒有瀏海｜旁分油頭｜背頭｜寸頭｜波波頭｜一刀切短髮｜耳下短髮｜鎖骨髮｜及腰長髮｜層次剪｜狼尾髮型｜公主切｜馬尾｜丸子頭｜編髮｜半紮髮｜大波浪｜小捲髮｜燙髮｜羊毛捲｜復古捲｜濕髮造型｜光頭｜剃髮');
addedChoices('appearance', '髮色與染髮', '深棕髮｜淺棕髮｜栗棕髮｜奶茶棕｜茶黑色｜冷灰色｜銀白髮｜金髮｜銅紅色｜酒紅色｜粉紅髮｜粉紫髮｜霧藍髮｜挑染｜漸層染｜耳圈染');
const hair = categoryData.appearance.groups['頭髮與造型'];
const movedHair = hair.filter(item => ['黑髮', '棕色頭髮', '染髮亦可'].includes(item));
categoryData.appearance.groups['頭髮與造型'] = hair.filter(item => !movedHair.includes(item));
categoryData.appearance.groups['髮色與染髮'].unshift(...movedHair);
addedChoices('appearance', '其他特徵', '骨節分明的手｜手指修長｜掌心溫暖｜指甲整潔｜笑起來露虎牙｜嘴角自然上揚｜側臉好看｜頸肩線條好看｜姿態挺拔｜聲線低沉');
addedChoices('appearance', '氣質風格', '清冷氣質｜書卷氣｜有少年感｜有少女感｜成熟大方｜英氣俐落｜慵懶自在｜優雅從容｜安靜有存在感｜活潑俏皮｜神秘感｜復古氣質｜清新自然｜有反差感');
addedChoices('appearance', '穿搭風格', '休閒風｜簡約風｜運動休閒｜街頭風｜Y2K｜Grunge（頹廢搖滾風）｜甜美可愛｜日系｜韓系｜歐美風｜法式休閒｜復古風｜美式復古｜工裝風｜學院風｜古著混搭｜極簡風｜中性穿搭｜機能風｜戶外山系｜都會通勤｜西裝風｜新中式｜哥德風｜龐克風｜鄉村田園風');
// Present hair color next to hairstyles while keeping the original catalog keys.
const appearanceGroups = categoryData.appearance.groups;
categoryData.appearance.groups = {
  '身高與體態': appearanceGroups['身高與體態'],
  '臉型與輪廓': appearanceGroups['臉型與輪廓'],
  '眼睛與眉毛': appearanceGroups['眼睛與眉毛'],
  '頭髮與造型': appearanceGroups['頭髮與造型'],
  '髮色與染髮': appearanceGroups['髮色與染髮'],
  '其他特徵': appearanceGroups['其他特徵'],
  '氣質風格': appearanceGroups['氣質風格'],
  '穿搭風格': appearanceGroups['穿搭風格']
};
addedChoices('personality', '個性氣質', '慢熱｜自來熟｜喜歡獨處｜享受熱鬧｜有點古怪但有趣｜有孩子氣的一面｜看起來嚴肅其實很愛笑｜講話爽快｜喜歡有來有往地鬥嘴｜不怕冷場｜有勝負心｜有野心｜細節控｜不拘小節｜有儀式感｜隨遇而安｜好奇又愛問問題｜有自己的節奏｜喜歡冒險｜懂得自嘲｜擅長觀察人｜對喜歡的事很執著');
addedChoices('personality', '思考行動', '先規劃再行動｜邊做邊摸索｜習慣把問題寫下來｜做決定前會查資料｜相信直覺｜擅長抓住重點｜能耐心研究細節｜敢承認自己想錯了｜遇事會想幾個備案｜能自己拿主意｜願意請人幫忙｜遇到挫折會換個方法｜有長期目標｜喜歡把想法做出來｜願意為重要的事冒險｜能在壓力下作決定｜想清楚自己的取捨｜答應前會想清楚做不做得到');
addedChoices('personality', '日系漫畫角色氣質', '不服輸的競爭對手｜表面散漫的天才｜熱心過頭的行動派｜默默照顧人的同學｜愛吐槽的搭檔｜嘴硬心軟的朋友｜一本正經的搞笑角色｜看似乖巧其實愛捉弄人｜外向又容易害羞｜安靜但一開口就很犀利｜表面自信其實很怕輸｜不按牌理出牌的怪才｜很會炒熱氣氛的配角｜笨拙但很努力的主角');
addedChoices('emotional', '自我覺察', '看得出自己快要失去耐心｜能分辨自己是生氣還是受傷｜需要獨處時會先說｜能承認自己沒有安全感｜難過時願意求助｜接受別人需要不同的時間消化情緒｜不把工作壓力出在身邊的人身上');
addedChoices('emotional', '責任修復', '會說清楚自己錯在哪裡｜能接受道歉後對方還需要時間｜願意改掉反覆傷人的做法｜先確認彼此理解的是同一件事｜能在事後主動把話說開｜說不出口時願意先寫下來');
addedChoices('communication', '日常聯絡', '我們忙的時候會先說一聲｜我們輪流主動聯絡｜我們可以各自忙完再聊天｜我們會約好見面的時間｜我們想要獨處時可以直接說｜我們會分享一天最想說的一件事');
addedChoices('communication', '表達聆聽', '我們會先問對方想被聽見還是想聽建議｜我們不同意時也會讓對方說完｜我有在意的事會主動說｜我會問清楚自己不明白的地方｜我們會確認彼此聽懂了什麼｜我們能自在談論尷尬的事');
addedChoices('communication', '衝突處理', '我們需要暫停時會約好再談的時間｜我們先說自己在意什麼｜我發現自己說重了會先道歉｜我們會一起想下次怎麼做｜我們會避免在氣頭上作重大決定');
addedChoices('relationship', '相處節奏', '我們輪流安排週末｜我們每週留一晚給彼此｜我們忙時也能約短時間見面｜我們有一起做事也有各自的時間｜我們可以安靜待在同一個空間｜我們偶爾各自和朋友出門｜我們一起安排小旅行｜我們月底一起回顧最近過得怎樣｜我們會一起探索新餐廳｜我們可以自在地各玩各的｜我們會一起散步｜我們保留臨時起意約會的空間｜我們可以只在家吃飯也覺得開心｜我們輪流介紹自己的興趣｜我們各自出遊也能放心｜我們一起商量多久見一次｜我們會事先說好公開關係的時機｜我們尊重彼此投入關係的步調｜我們會一起安排節日｜我們接受有時只想早點回家｜我們會為對方的重要日子留時間｜我們遇到忙季會重新安排相處時間');
addedChoices('relationship', '共同責任', '我會主動分擔家務｜我會說出自己的需要｜我們輪流照顧狀態較差的一方｜我們會分擔計畫背後的瑣事｜我們會在事情太多的時候重新分工');
addedChoices('lifestyle', '休閒環境', '喜歡清晨｜喜歡夜晚｜喜歡熬夜｜週末喜歡睡到自然醒｜喜歡在家看電影｜喜歡逛書店｜喜歡看展覽｜喜歡看演出｜喜歡爬山｜喜歡逛市集｜喜歡咖啡館｜喜歡在海邊散步');
addedChoices('lifestyle', '飲食習慣', '全素（Vegan）｜蛋奶素｜蛋素｜奶素｜魚素（Pescatarian）｜彈性素食｜葷食｜清真飲食｜無麩質飲食｜不吃牛肉｜不吃豬肉｜不吃海鮮｜喜歡吃辣｜偏好清淡口味｜喜歡自己煮｜喜歡外出用餐｜喜歡嘗試不同菜系');
const homeHabits = categoryData.lifestyle.groups['作息居家'];
categoryData.lifestyle.groups['作息居家'] = homeHabits;
addedChoices('lifestyle', '我們的日常', '我們輪流煮飯和洗碗｜我們一起買菜｜我們各自整理自己的東西｜我們一起照顧寵物｜我們輪流規劃假日｜我們一起整理共同空間｜我們可以有不同的作息｜我會提前告訴對方自己的安排｜我也會留時間陪對方做他喜歡的事｜我們一起商量是否同住｜我們同住時也會留給彼此獨處的空間');
const sharedActivityGroup = '我們想一起做的事';
const sharedActivityMoves = new Map();
const sharedActivityAliases = new Map([
  ['出門前願意一起安排路線', '我們出門前一起安排路線'],
  ['願意輪流安排約會', '我們輪流安排約會'],
  ['願意分擔照顧寵物', '我們一起照顧寵物'],
  ['我們輪流規劃假日', '我們輪流安排週末'],
  ['注意共同空間的整潔', '我們一起整理共同空間']
]);
function moveSharedActivities(category, group, items = categoryData[category].groups[group]) {
  for (const item of items) {
    const choice = sharedActivityAliases.get(item) || item;
    sharedActivityMoves.set(`${category}::${group}::${item}`, `lifestyle::${sharedActivityGroup}::${choice}`);
    addedChoices('lifestyle', sharedActivityGroup, choice);
  }
  const groups = categoryData[category].groups;
  const remaining = groups[group].filter(item => !items.includes(item));
  if (remaining.length) groups[group] = remaining;
  else delete groups[group];
}
moveSharedActivities('lifestyle', '一起生活的小細節');
moveSharedActivities('lifestyle', '我們的日常');
moveSharedActivities('relationship', '相處節奏', p('我們輪流安排週末｜我們一起安排小旅行｜我們月底一起回顧最近過得怎樣｜我們會一起探索新餐廳｜我們會一起散步｜我們可以只在家吃飯也覺得開心｜我們輪流介紹自己的興趣｜我們會一起安排節日'));
addedChoices('lifestyle', '你希望對方喜歡的興趣', '閱讀小說｜讀漫畫｜看電影｜追劇｜聽音樂｜唱歌｜彈樂器｜攝影｜拍影片｜畫畫｜手作｜陶藝｜拼模型｜桌上遊戲｜電玩｜寫作｜學語言｜逛博物館｜看舞台劇｜看球賽｜跳舞｜瑜伽｜重訓｜跑步｜騎單車｜游泳｜攀岩｜打羽毛球｜打網球｜露營｜園藝｜做甜點｜沖咖啡｜泡茶｜逛古著店｜逛市集｜探索美食｜研究歷史｜參與義工活動');
addedChoices('lifestyle', sharedActivityGroup, '我們一起看電影｜我們一起聽演唱會｜我們一起玩桌遊｜我們一起打球｜我們一起看展覽｜我們一起去露營｜我們一起做甜點｜我們一起學一門語言｜我們一起拍照記錄旅行｜我們一起逛書店｜我們一起做義工｜我們一起養植物');
addedChoices('family', '朋友社交', '願意把伴侶介紹給朋友｜聚會前會一起確認安排｜可以各自赴約｜尊重彼此不想參加的聚會');
addedChoices('future', '長期規劃', '想一起經營一個家｜想一起存緊急備用金｜願意討論照顧家人的安排｜想定期留時間給共同興趣');
addedChoices('finance', '金錢觀念', '願意一起談大額開支｜會按收入比例分擔開支｜會為各自的興趣留預算｜會為共同目標存錢');
const categoryPrompts = {
  identity: '你希望認識怎樣的對象？可以從年齡、生活地點或背景開始，選你在意的就好。',
  appearance: '什麼樣的外貌或打扮會讓你多看一眼？',
  personality: '什麼樣的個性會讓你想和這個人多聊一會兒？',
  emotional: '遇到壓力、低落或爭執時，你希望對方怎麼面對？',
  communication: '從平時聊天到有分歧時，你希望你們怎麼說、怎麼聽？',
  relationship: '想像你們在一起的一週。你想和對方一起做什麼？你也想為這段感情做些什麼？',
  lifestyle: '想像一個平常的早晨和週末。你希望兩個人怎樣一起過？',
  finance: '工作和花錢方式會影響每天的生活。哪些條件對你有意義？',
  family: '你希望你們怎樣和彼此的家人、朋友相處？',
  future: '幾年後，你想和對方一起過怎樣的生活？',
  intimacy: '親密相處時，你希望彼此怎樣表達需要和尊重界線？此區可跳過。',
  values: '哪些想法你希望彼此有共識？哪些差異你能自在接受？',
  boundaries: '請點選你不希望對方做的事。選中的行為會列為你不能接受的界線。'
};
const groupPrompts = {
  '性別與身份': '你希望認識怎樣的對象？',
  '職業與工作型態': '你對對方的工作型態有什麼偏好？',
  '臉型與輪廓': '犬系、貓系等是外貌印象，可以和具體五官特徵一起選。',
  '相處節奏': '你希望多久見一次、保留多少個人空間，以及用什麼步調建立關係？',
  [sharedActivityGroup]: '從約會到做家務，選你想和對方一起做的事。',
  '暴力控制': '我不希望對方使用暴力、威脅我，或控制我的生活。',
  '欺瞞不尊重': '我不希望對方欺瞞、羞辱我，或忽視我的同意。',
  '責任安全': '我不希望對方有以下危害安全、隱瞞或侵犯界線的行為。'
};
const updatedLabels = new Map([
  ['年長一些', '比我年長'], ['年輕一些', '比我年輕'],
  ['跨文化關係亦可', '接受跨文化關係'], ['有眼緣即可', '有眼緣'],
  ['光頭或剃髮亦可', '光頭或剃髮'],
  ['飲食習慣相近', '飲食習慣相近'], ['素食相容', '接受素食']
]);
const hiddenLegacyChoices = new Set(['光頭或剃髮亦可', '飲食習慣相近', '素食相容']);
const cleanChoiceLabel = value => updatedLabels.get(value) || value.replaceAll('亦可', '');
for (const [category, hint] of Object.entries(categoryPrompts)) categoryData[category].hint = hint;
const shownGroupName = group => ({
  '頭髮與造型': '髮型與髮質', '日系漫畫角色氣質': '像漫畫角色般的反差與魅力'
})[group] || group;
const currentChoiceKey = key => {
  if (sharedActivityMoves.has(key)) return sharedActivityMoves.get(key);
  const [category, group, option] = key.split('::');
  if (category === 'identity' && group === '背景條件' && career.includes(option)) {
    return `identity::職業與工作型態::${option}`;
  }
  if (category === 'appearance' && group === '頭髮與造型' && movedHair.includes(option)) {
    return `appearance::髮色與染髮::${option}`;
  }
  return key;
};
const hallData={
 appearanceHall:{name:'外貌殿',seal:'鏡',symbol:'銅鏡 · 桃花',line:'看見自然吸引，也看見完整的人',cats:['identity','appearance']},
 heartHall:{name:'心性殿',seal:'心',symbol:'蓮花 · 心燈',line:'尋找能彼此理解的內在世界',cats:['personality','emotional','values']},
 dailyHall:{name:'日常殿',seal:'日',symbol:'茶席 · 晨光',line:'想像兩個人真正生活的日子',cats:['lifestyle','finance']},
 togetherHall:{name:'相處殿',seal:'伴',symbol:'雙燕 · 同心結',line:'理解溝通、陪伴與修復的方式',cats:['communication','relationship']},
 familyHall:{name:'家庭殿',seal:'家',symbol:'庭院 · 團圓燈',line:'梳理家庭、朋友與彼此的界線',cats:['family']},
 futureHall:{name:'未來殿',seal:'願',symbol:'遠山 · 卷軸',line:'看看兩個人是否走向相近的遠方',cats:['future']},
 intimacyHall:{name:'親密殿',seal:'密',symbol:'月簾 · 並蒂蓮',line:'私密選填，尊重同意與身體感受',cats:['intimacy']},
 boundaryHall:{name:'界線殿',seal:'界',symbol:'石獅 · 守護門',line:'清楚守護不能被越過的安全界線',cats:['boundaries']}
};
let state=(()=>{try{return Object.assign({selected:[],custom:[],explored:[],exploredHalls:[],ranges:{},editedLabels:{},rangeNotes:{},profile:{}},JSON.parse(localStorage.getItem(STORE_KEY)||'{}'))}catch{return{selected:[],custom:[],explored:[],exploredHalls:[],ranges:{},editedLabels:{},rangeNotes:{},profile:{}}}})(),active='identity',activeHall='appearanceHall',showAll=false,editingKey=null;
state.ranges=Object.assign({age:{min:25,max:40,enabled:false},height:{min:160,max:185,enabled:false},weight:{min:50,max:85,enabled:false}},state.ranges||{});
state.editedLabels=state.editedLabels||{};state.rangeNotes=state.rangeNotes||{};state.profile=state.profile||{};
const esc=s=>String(s).replace(/[&<>'"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c])),label=k=>k.split('::').slice(2).join('::'),displayLabel=k=>state.editedLabels[k]?.trim()||(k.split('::')[1]==='自訂'?label(k):cleanChoiceLabel(label(k))),cat=k=>k.split('::')[0],save=()=>localStorage.setItem(STORE_KEY,JSON.stringify(state));
const remappedSelections = [...new Set(state.selected.map(currentChoiceKey))];
for (const [key, value] of Object.entries(state.editedLabels)) {
  const nextKey = currentChoiceKey(key);
  if (nextKey !== key) {
    state.editedLabels[nextKey] ??= value;
    delete state.editedLabels[key];
  }
}
if (remappedSelections.some((key, index) => key !== state.selected[index]) || remappedSelections.length !== state.selected.length) {
  state.selected = remappedSelections;
  save();
}
if(state.paperThemeVersion!==2){state.paperTheme='moon';state.paperThemeVersion=2;save()}
function toast(s){let e=document.querySelector('#toast');e.textContent=s;e.classList.add('show');setTimeout(()=>e.classList.remove('show'),1800)}
function room(id){document.querySelectorAll('.room').forEach(x=>x.classList.toggle('active',x.id===id));document.querySelector('.home-details').style.display=id==='home'?'block':'none';document.querySelector('.site-header').classList.toggle('inner',id!=='home');scrollTo({top:0,behavior:'smooth'});location.hash=id;if(id==='prayer')prayer()}
document.querySelectorAll('[data-room]').forEach(b=>b.onclick=e=>{e.preventDefault();document.querySelector('.nav').classList.remove('open');document.querySelector('.menu-toggle').setAttribute('aria-expanded','false');room(b.dataset.room)});document.querySelector('.menu-toggle').onclick=e=>{let nav=document.querySelector('.nav'),open=nav.classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',String(open))};addEventListener('scroll',()=>document.querySelector('.site-header').classList.toggle('scrolled',scrollY>30));
function hallCount(h){let count=state.selected.filter(k=>h.cats.includes(cat(k))).length;if(h.cats.includes('identity')&&state.ranges.age.enabled)count++;if(h.cats.includes('appearance'))count+=['height','weight'].filter(x=>state.ranges[x].enabled).length;return count}
const hallKeys=Object.keys(hallData);
function enterHall(id,scroll=true){activeHall=id;active=hallData[activeHall].cats[0];if(!state.exploredHalls.includes(activeHall))state.exploredHalls.push(activeHall);save();document.querySelector('#wish-search').value='';halls();catalog();progress();if(scroll)document.querySelector('.catalog-tools').scrollIntoView({behavior:'smooth',block:'start'})}
function goHall(delta){let i=hallKeys.indexOf(activeHall),next=i+delta;if(next<0)return;if(next>=hallKeys.length){document.querySelector('.selected-card').scrollIntoView({behavior:'smooth',block:'start'});return}enterHall(hallKeys[next])}
function updateHallNav(){let i=hallKeys.indexOf(activeHall),h=hallData[activeHall],last=i===hallKeys.length-1;document.querySelector('#hall-mobile-number').textContent=`第 ${i+1}／${hallKeys.length} 殿`;document.querySelector('#hall-mobile-name').textContent=h.name;document.querySelector('#hall-footer-current').textContent=h.name;['#hall-prev','#hall-prev-bottom'].forEach(s=>document.querySelector(s).disabled=i===0);document.querySelector('#hall-next').disabled=last;document.querySelector('#hall-next-bottom').textContent=last?'完成八殿，查看願單 ↓':'下一殿 →'}
function halls(){document.querySelector('#hall-map').innerHTML=Object.entries(hallData).map(([id,h],i)=>`<button class="hall-card ${id===activeHall?'active':''} ${state.exploredHalls.includes(id)?'visited':''}" data-hall="${id}" style="--hall-x:${(i%4)*33}%"><span class="hall-number">${String(i+1).padStart(2,'0')}</span><i>${h.seal}</i><b>${h.name}</b><small>${h.symbol}</small><em>${h.line}</em><strong>${hallCount(h)||'入殿'}</strong></button>`).join('');document.querySelectorAll('[data-hall]').forEach(b=>b.onclick=()=>enterHall(b.dataset.hall));updateHallNav()}
function rangeCard(type,title,unit,lo,hi,step){
  let r=state.ranges[type],start=(r.min-lo)/(hi-lo)*100,end=(r.max-lo)/(hi-lo)*100,note=state.rangeNotes[type]||'';
  return `<details class="range-card" ${r.enabled?'open':''}><summary><span>${title}</span><b>${r.min}–${r.max} ${unit}</b><i>調整 ›</i></summary><div class="range-body"><label class="range-enable"><input type="checkbox" data-enable-range="${type}" ${r.enabled?'checked':''}> 將此範圍加入我的願單</label><div class="range-values"><span>最低 <b data-min-label="${type}">${r.min}</b> ${unit}</span><span>最高 <b data-max-label="${type}">${r.max}</b> ${unit}</span></div><div class="dual-range" data-dual="${type}" style="--range-start:${start}%;--range-end:${end}%"><div class="dual-track"></div><label><span>最低值</span><input aria-label="${title}最低值" type="range" min="${lo}" max="${hi}" step="${step}" value="${r.min}" data-range="${type}" data-end="min"></label><label><span>最高值</span><input aria-label="${title}最高值" type="range" min="${lo}" max="${hi}" step="${step}" value="${r.max}" data-range="${type}" data-end="max"></label></div><div class="range-scale"><span>${lo}</span><span>${hi} ${unit}</span></div><label class="range-detail-label">補充說明（選填）<input type="text" maxlength="80" data-range-note="${type}" value="${esc(note)}" placeholder="例如：理想範圍，可保留彈性"></label></div></details>`
}
function rangeBlock(category){if(category==='identity')return `<section class="numeric-section"><h3>可調整範圍</h3>${rangeCard('age','理想年齡範圍','歲',18,80,1)}</section>`;if(category==='appearance')return `<section class="numeric-section"><h3>可調整範圍</h3>${rangeCard('height','理想身高範圍','公分',140,210,1)}${rangeCard('weight','理想體重範圍','公斤',35,150,1)}<p class="range-note">身高與體重只是可選偏好，不能完整代表一個人的健康、外貌或價值。</p></section>`;return''}
function choiceMarkup(category,g,x){
  const k=`${category}::${g}::${x}`,on=state.selected.includes(k),shown=displayLabel(k);
  return `<div class="choice-unit ${on?'selected':''}"><button class="choice-chip ${on?'selected':''}" data-choice="${esc(k)}" aria-pressed="${on}"><span aria-hidden="true">${on?'✓':'＋'}</span>${esc(shown)}</button><button class="choice-edit-button" data-edit-key="${esc(k)}" aria-label="編輯「${esc(shown)}」" ${on?'':'hidden'} title="編輯文字">✎</button></div>`;
}
function finishEdit(k,value){let v=value.trim();if(v&&v!==(k.split('::')[1]==='自訂'?label(k):cleanChoiceLabel(label(k))))state.editedLabels[k]=v;else delete state.editedLabels[k];editingKey=null;save();catalog();selected();prayer()}
function catalog(){
  const q=document.querySelector('#wish-search').value.trim(),categories=hallData[activeHall].cats;
  document.querySelector('#wish-list').innerHTML=categories.map(category=>{
    const d=categoryData[category];
    const groups=Object.entries(d.groups).map(([g,opts])=>{
      const choices = opts.filter(x => {
        const key = `${category}::${g}::${x}`;
        if (hiddenLegacyChoices.has(x) && !state.selected.includes(key)) return false;
        return !q || displayLabel(key).includes(q) || x.includes(q) || shownGroupName(g).includes(q);
      });
      const prompt = groupPrompts[g] ? `<p class="wish-group-prompt">${groupPrompts[g]}</p>` : '';
      return choices.length?`<section class="wish-group"><h3>${shownGroupName(g)}</h3>${prompt}<div class="choice-cloud">${choices.map(x=>choiceMarkup(category,g,x)).join('')}</div></section>`:'';
    }).join('');
    const custom=state.selected.filter(k=>cat(k)===category&&k.split('::')[1]==='自訂'&&(!q||displayLabel(k).includes(q)));
    const customMarkup=custom.length?`<section class="wish-group"><h3>我的自訂條件</h3><div class="choice-cloud">${custom.map(k=>choiceMarkup(category,'自訂',label(k))).join('')}</div></section>`:'';
    if(q&&!groups&&!customMarkup)return '';
    return `<section class="hall-category" data-category="${category}"><div class="category-intro"><span>${hallData[activeHall].seal}</span><div><h3>${d.label}</h3><p>${d.hint}</p></div></div>${q?'':rangeBlock(category)}${groups}${customMarkup}</section>`;
  }).join('')||'<p class="empty-results">本殿沒有符合的條件，可以在下方自行新增。</p>';
  const customInput = document.querySelector('#custom-wish');
  customInput.placeholder = activeHall === 'boundaryHall' ? '例如：未經同意公開我的私事'
    : activeHall === 'togetherHall' ? '例如：我會主動說出自己的需要'
    : activeHall === 'dailyHall' ? '例如：我們週末一起準備早餐'
    : '例如：我希望對方也喜歡逛書店';
  bindChoices();
  document.querySelectorAll('[data-enable-range]').forEach(x=>x.onchange=()=>{state.ranges[x.dataset.enableRange].enabled=x.checked;save();halls();selected();prayer()});
  document.querySelectorAll('[data-range-note]').forEach(x=>x.oninput=()=>{state.rangeNotes[x.dataset.rangeNote]=x.value;save();selected();prayer()});
  document.querySelectorAll('[data-range]').forEach(x=>x.oninput=()=>{let r=state.ranges[x.dataset.range],v=+x.value;if(x.dataset.end==='min')r.min=Math.min(v,r.max);else r.max=Math.max(v,r.min);x.value=r[x.dataset.end];document.querySelector(`[data-${x.dataset.end}-label="${x.dataset.range}"]`).textContent=r[x.dataset.end];x.closest('.range-card').querySelector('summary b').textContent=`${r.min}–${r.max} ${x.dataset.range==='age'?'歲':x.dataset.range==='height'?'公分':'公斤'}`;let dual=x.closest('.dual-range'),lo=+x.min,hi=+x.max;dual.style.setProperty('--range-start',(r.min-lo)/(hi-lo)*100+'%');dual.style.setProperty('--range-end',(r.max-lo)/(hi-lo)*100+'%');r.enabled=true;x.closest('.range-card').querySelector('[data-enable-range]').checked=true;save();halls();selected();prayer()})
}
function bindChoices(){
  document.querySelectorAll('[data-choice]').forEach(b=>b.onclick=()=>toggle(b.dataset.choice));
  document.querySelectorAll('[data-edit-key]').forEach(b=>b.onclick=()=>{
    editingKey=b.dataset.editKey;
    const dialog=document.querySelector('#choice-editor'),input=document.querySelector('#choice-editor-text');
    input.value=displayLabel(editingKey);dialog.showModal();input.focus();input.select();
  });
}
function toggle(k){
  const i=state.selected.indexOf(k);
  if(i<0)state.selected.push(k);else state.selected.splice(i,1);
  if(!state.explored.includes(cat(k)))state.explored.push(cat(k));
  // Keep the same elements and dimensions so tapping never reflows the options.
  document.querySelectorAll('[data-choice]').forEach(button=>{
    if(button.dataset.choice!==k)return;
    const on=state.selected.includes(k);
    button.classList.toggle('selected',on);button.setAttribute('aria-pressed',String(on));
    button.querySelector('span').textContent=on?'✓':'＋';
    button.parentElement.classList.toggle('selected',on);
    button.parentElement.querySelector('[data-edit-key]').hidden=!on;
  });
  save();halls();selected();progress();prayer();
}
function selected(){let rs=Object.entries(state.ranges).filter(([,r])=>r.enabled).map(([type,r])=>({type,text:`${type==='age'?'年齡':type==='height'?'身高':'體重'} ${r.min}–${r.max} ${type==='age'?'歲':type==='height'?'公分':'公斤'}`,note:state.rangeNotes[type]||''})),a=showAll?state.selected:state.selected.slice(-Math.max(0,8-rs.length));const count = state.selected.length + rs.length;
  document.querySelector('#selected-count').textContent = count;
  const mobileCount = document.querySelector('#mobile-selected-count');
  const countLabel = `已選 ${count} 項`;
  if (mobileCount.textContent !== countLabel) mobileCount.textContent = countLabel;
  document.querySelector('#selected-preview').innerHTML=(a.length||rs.length)?rs.map(r=>`<button class="selected-token" data-remove-range="${r.type}"><span>${r.text}${r.note?`<small>${esc(r.note)}</small>`:''}</span><i>×</i></button>`).join('')+a.map(k=>`<button class="selected-token" data-sel="${esc(k)}"><span>${esc(displayLabel(k))}</span><i>×</i></button>`).join(''):'<p class="empty-selection">尚未選擇任何特質。</p>';document.querySelectorAll('[data-sel]').forEach(b=>b.onclick=()=>toggle(b.dataset.sel));document.querySelectorAll('[data-remove-range]').forEach(b=>b.onclick=()=>{state.ranges[b.dataset.removeRange].enabled=false;save();halls();catalog();selected();prayer()});document.querySelector('#expand-selections').textContent=showAll?'收起':'查看全部'}
function progress(){document.querySelector('#explored-count').textContent=state.exploredHalls.length;document.querySelector('#progress-fill').style.width=state.exploredHalls.length/8*100+'%'}
document.querySelector('#hall-prev').onclick=()=>goHall(-1);document.querySelector('#hall-next').onclick=()=>goHall(1);document.querySelector('#hall-prev-bottom').onclick=()=>goHall(-1);document.querySelector('#hall-next-bottom').onclick=()=>goHall(1);
document.querySelector('#wish-search').oninput=catalog;document.querySelector('#clear-search').onclick=()=>{document.querySelector('#wish-search').value='';catalog()};document.querySelector('#expand-selections').onclick=()=>{showAll=!showAll;selected()};document.querySelector('#clear-selections').onclick=()=>{if(confirm('確定清空目前的紅線願單？')){state.selected=[];state.editedLabels={};state.rangeNotes={};Object.values(state.ranges).forEach(r=>r.enabled=false);save();halls();catalog();selected();prayer()}};
document.querySelector('#custom-form').onsubmit=e=>{e.preventDefault();let i=document.querySelector('#custom-wish'),v=i.value.trim();if(!v)return;let k=`${active}::自訂::${v}`;if(state.selected.includes(k)){toast('這項已在願單中');return}state.selected.push(k);state.custom.push({cat:active,label:v});i.value='';save();halls();catalog();selected();prayer();toast('已加入紅線願單')};
function names(cs){return state.selected.filter(k=>cs.includes(cat(k))).map(displayLabel)}
function formatBirthday(value){if(!value)return'未有填寫';let [y,m,d]=value.split('-');return `${y} 年 ${Number(m)} 月 ${Number(d)} 日`}
function currentDateText(){let now=new Date();return `${now.getFullYear()} 年 ${now.getMonth()+1} 月 ${now.getDate()} 日`}
function prayer(){
  const profile=state.profile||{},name=profile.name?.trim()||'',birthday=formatBirthday(profile.birthday),address=profile.address?.trim()||'',status=profile.status==='其他感情狀況'&&profile.statusOther?.trim()?profile.statusOther.trim():profile.status?.trim()||'未有填寫',problem=profile.problem?.trim()||'希望月老指引我遇見合適的良緣';
  const ranges=Object.entries(state.ranges).filter(([,r])=>r.enabled).map(([t,r])=>`${t==='age'?'年齡':t==='height'?'身高':'體重'}約為 ${r.min} 至 ${r.max} ${t==='age'?'歲':t==='height'?'公分':'公斤'}${state.rangeNotes[t]?.trim()?`（${state.rangeNotes[t].trim()}）`:''}`);
  const sections=[
    ['基本條件與外貌偏好',[...ranges,...names(['identity','appearance'])]],
    ['心性、情緒與價值觀',names(['personality','emotional','values'])],
    ['我們想要的溝通與相處方式',names(['communication','relationship'])],
    ['我們的日常生活與金錢安排',names(['lifestyle','finance'])],
    ['家庭與社交',names(['family'])],
    ['婚姻與未來方向',names(['future'])],
    ['親密關係與同意',names(['intimacy'])]
  ];
  const chosenCount=ranges.length+state.selected.length;
  const paragraphs=sections.filter(([,items])=>items.length).map(([title,items])=>`${title}：${items.join('、')}。`);
  const boundaries=names(['boundaries']);
  const devotee=name?`信眾${name}`:'信眾＿＿＿';
  const details = [
    profile.birthday ? `我的生日是 ${birthday}` : '',
    address ? `現居 ${address}` : '',
    status !== '未有填寫' ? `目前的感情狀況是「${status}」` : ''
  ].filter(Boolean);
  const opening = [
    `${name ? devotee : '我'}，於 ${currentDateText()} 誠心來到月老座前參拜。`,
    details.length ? `${details.join('，')}。` : ''
  ].filter(Boolean).join('\n\n');
  const currentSituation=`懇請月老慈悲幫忙。我目前在感情上所面對、或希望得到指引的事情是：${problem}。`;
  const wish=paragraphs.length?paragraphs.join('\n\n'):'我盼望遇見一位真誠、善良、願意溝通，並能彼此尊重、安心相處的人。';
  const boundaryText=boundaries.length?`我不希望在關係中出現以下行為：${boundaries.join('、')}。亦懇請月老讓我保持清醒，懂得辨別真心與不適合的關係。`:'亦懇請月老讓我在感情中保持清醒，懂得尊重彼此的安全與界線。';
  const text=`${opening}\n\n${currentSituation}\n\n我希望遇見一位能真誠相待的人。以下是我在意的特質，以及我想和對方一起建立的生活：\n\n${wish}\n\n${boundaryText}\n\n若有合適的良緣，懇請月老為我指引，讓我們在適當的時間相遇，並以真誠、尊重與行動好好相處。若時機未至，也請讓我安住當下，不強求、不委屈。謹此誠心祈願。`;
  for (const selector of ['#prayer-output', '#prayer-reader-text', '#prayer-print-text']) {
    document.querySelector(selector).textContent = text;
  }
  document.querySelector('#prayer-selection-count').textContent=chosenCount;
  document.querySelector('#prayer-profile-name').textContent=name||'尚未填寫';
  document.querySelector('#prayer-profile-status').textContent=status==='未有填寫'?'請先完成上一頁資料':status;
}
const paperPalettes={
  cinnabar:{bg:'#f7ecd7',ink:'#362b23',accent:'#8f292c',border:'#c2a16d'},
  moon:{bg:'#121a32',ink:'#f3e7cc',accent:'#d7b96a',border:'#8b7041',image:'assets/eight-halls.jpg'},
  temple:{bg:'#2a0f15',ink:'#f5e6cf',accent:'#e0b36c',border:'#a35a4d',image:'assets/prayer-hall.jpg'},
  peach:{bg:'#fae9e3',ink:'#4b292d',accent:'#a33b54',border:'#d6a58d'}
};
function applyPaperTheme(theme){
  theme=paperPalettes[theme]?theme:'moon';state.paperTheme=theme;
  document.querySelector('.prayer-paper').className=`prayer-paper theme-${theme}`;
  document.querySelectorAll('input[name="paper-theme"]').forEach(x=>x.checked=x.value===theme);
  save();
}
async function downloadPrayerImage(){
  const text=document.querySelector('#prayer-output').textContent,palette=paperPalettes[state.paperTheme]||paperPalettes.cinnabar,canvas=document.createElement('canvas'),ctx=canvas.getContext('2d'),width=1400,pad=150,maxWidth=width-pad*2;ctx.font='32px "Noto Serif TC","Songti TC",serif';
  const lines=[];text.split('\n').forEach(paragraph=>{if(!paragraph){lines.push('');return}let line='';for(const ch of paragraph){if(ctx.measureText(line+ch).width>maxWidth){lines.push(line);line=ch}else line+=ch}if(line)lines.push(line)});
  canvas.width=width;canvas.height=Math.max(1800,420+lines.length*62);ctx.fillStyle=palette.bg;ctx.fillRect(0,0,canvas.width,canvas.height);
  if(palette.image){let img=await new Promise((resolve,reject)=>{let i=new Image();i.onload=()=>resolve(i);i.onerror=reject;i.src=palette.image});let scale=Math.max(canvas.width/img.width,canvas.height/img.height),w=img.width*scale,h=img.height*scale;ctx.drawImage(img,(canvas.width-w)/2,(canvas.height-h)/2,w,h);ctx.fillStyle=state.paperTheme==='moon'?'rgba(8,16,39,.78)':'rgba(34,8,13,.76)';ctx.fillRect(0,0,canvas.width,canvas.height)}
  ctx.strokeStyle=palette.accent;ctx.lineWidth=4;ctx.strokeRect(55,55,canvas.width-110,canvas.height-110);ctx.strokeStyle=palette.border;ctx.lineWidth=2;ctx.strokeRect(72,72,canvas.width-144,canvas.height-144);ctx.textAlign='center';ctx.fillStyle=palette.accent;ctx.font='700 58px "Noto Serif TC","Songti TC",serif';ctx.fillText('祈 願 文',width/2,175);ctx.font='22px "Noto Serif TC","Songti TC",serif';ctx.fillStyle=palette.border;ctx.fillText('月 老 紅 線 願 所',width/2,225);ctx.beginPath();ctx.moveTo(width/2-100,258);ctx.lineTo(width/2+100,258);ctx.strokeStyle=palette.accent;ctx.stroke();ctx.textAlign='left';ctx.fillStyle=palette.ink;ctx.font='32px "Noto Serif TC","Songti TC",serif';let y=340;lines.forEach(line=>{if(!line){y+=30}else{ctx.fillText(line,pad,y);y+=62}});ctx.strokeStyle=palette.accent;ctx.lineWidth=5;ctx.strokeRect(width-210,canvas.height-235,92,92);ctx.fillStyle=palette.accent;ctx.font='52px "Noto Serif TC",serif';ctx.textAlign='center';ctx.fillText('緣',width-164,canvas.height-168);canvas.toBlob(blob=>{let a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='我的月老祈願文.png';a.click();URL.revokeObjectURL(a.href);toast('祈願文圖片已下載')},'image/png');
}
const profileInputs={name:'#profile-name',birthday:'#profile-birthday',address:'#profile-address',status:'#profile-status',statusOther:'#profile-status-other',problem:'#profile-problem'};
Object.entries(profileInputs).forEach(([key,selector])=>{let input=document.querySelector(selector);input.value=state.profile[key]||'';input.oninput=()=>{state.profile[key]=input.value;save();prayer()}});
function updateOtherStatus(){let select=document.querySelector('#profile-status'),field=document.querySelector('#profile-status-other-field'),input=document.querySelector('#profile-status-other'),isOther=select.value==='其他感情狀況';field.hidden=!isOther;input.required=isOther;if(!isOther){input.value='';state.profile.statusOther='';save()}prayer()}
document.querySelector('#profile-status').addEventListener('change',updateOtherStatus);updateOtherStatus();
document.querySelector('#profile-form').onsubmit=e=>{e.preventDefault();Object.entries(profileInputs).forEach(([key,selector])=>state.profile[key]=document.querySelector(selector).value.trim());save();prayer();room('prayer');toast('稟報資料已加入祈願文')};
applyPaperTheme(state.paperTheme||'moon');document.querySelectorAll('input[name="paper-theme"]').forEach(x=>x.onchange=()=>applyPaperTheme(x.value));document.querySelector('#copy-prayer').onclick=()=>navigator.clipboard.writeText(document.querySelector('#prayer-output').textContent).then(()=>toast('祈願文已複製'));document.querySelector('#download-prayer-image').onclick=downloadPrayerImage;document.querySelector('#print-prayer').onclick = () => window.print();
document.querySelector('#open-prayer-reader').onclick = () => {
  const reader = document.querySelector('#prayer-reader');
  reader.showModal();
  document.querySelector('#prayer-reader-text').scrollTop = 0;
};

document.querySelectorAll('[data-place-region]').forEach(button=>button.onclick=()=>{let region=button.dataset.placeRegion;document.querySelectorAll('[data-place-region]').forEach(item=>{let on=item.dataset.placeRegion===region;item.classList.toggle('active',on);item.setAttribute('aria-selected',on)});document.querySelectorAll('[data-place-panel]').forEach(panel=>{let on=panel.dataset.placePanel===region;panel.classList.toggle('active',on);panel.hidden=!on})});
halls();catalog();selected();progress();prayer();if(location.hash&&document.querySelector(location.hash))room(location.hash.slice(1));

document.querySelector('#choice-editor-form').onsubmit=e=>{
  e.preventDefault();const key=editingKey;
  finishEdit(key,document.querySelector('#choice-editor-text').value);
  document.querySelector('#choice-editor').close();
};
document.querySelector('#choice-editor-cancel').onclick=()=>document.querySelector('#choice-editor').close();
document.querySelector('#choice-editor').addEventListener('close',()=>{editingKey=null});
// Page switches in the phone preview and browser history use the URL hash.
addEventListener('hashchange',()=>{
  const id=location.hash.slice(1),target=document.getElementById(id);
  if(target?.classList.contains('room')&&!target.classList.contains('active'))room(id);
});

document.querySelectorAll('[data-guide-anchor]').forEach(button=>button.onclick=()=>document.getElementById(button.dataset.guideAnchor).scrollIntoView({behavior:'smooth',block:'start'}));
let entryTimers=[],entryOrigin=null;
function finishTempleEntry(){
  entryTimers.forEach(clearTimeout);entryTimers=[];
  const overlay=document.querySelector('#temple-entry');
  overlay.hidden=true;overlay.classList.remove('opening','revealed');overlay.setAttribute('aria-hidden','true');
  document.body.classList.remove('entering-temple');
  document.querySelector('#wishlist-title').setAttribute('tabindex','-1');
  document.querySelector('#wishlist-title').focus({preventScroll:true});
}
document.querySelector('[data-enter-temple]').onclick=e=>{
  e.preventDefault();
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){room('wishlist');return}
  const overlay=document.querySelector('#temple-entry');
  if(!overlay.hidden)return;
  entryOrigin=e.currentTarget;overlay.hidden=false;overlay.setAttribute('aria-hidden','false');
  document.body.classList.add('entering-temple');
  document.querySelector('#skip-entry').focus();
  entryTimers.push(setTimeout(()=>{room('wishlist');overlay.classList.add('opening')},250));
  entryTimers.push(setTimeout(() => overlay.classList.add('revealed'), 1140));
  entryTimers.push(setTimeout(finishTempleEntry, 1500));
};
document.querySelector('#skip-entry').onclick=()=>{room('wishlist');finishTempleEntry()};
document.querySelector('#temple-entry').addEventListener('keydown',e=>{if(e.key==='Escape'){room('wishlist');finishTempleEntry()}if(e.key==='Tab'){e.preventDefault();document.querySelector('#skip-entry').focus()}});

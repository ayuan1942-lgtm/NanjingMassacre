/* ============================================================
   南京大屠杀纪念网站 · 多语言字典与切换逻辑
   简体中文为默认正文；繁体/英文/日文按原文匹配替换文本节点。
   ============================================================ */
(function () {
  'use strict';

  // 原文（简体）与三语译文逐条对应，顺序与 texts 一致
  const ZH = [
    `铭记 · 南京大屠杀死难者纪念`,`铭记南京`,`史实`,`数据`,`时间线`,`证言`,`铁证`,`影像`,`铭记`,
    `一九三七年十二月十三日`,`南京大屠杀`,`万以上`,`遇难同胞 · 平均每 12 秒逝去一个生命`,
    `"昭昭前事，惕惕后人；警钟长鸣，吾辈自强。"`,`向下 · 走进历史`,`以 国 之 名 &nbsp; 祭 我 同 胞`,
    `那段不能忘却的历史`,
    `南京大屠杀，是 1937 年 12 月 13 日至 1938 年 1 月约六周内，侵华日军攻陷南京后，对平民和放下武器的战俘实施的屠杀、强奸、纵火、抢劫等暴行的统称，是二战史上"三大惨案"之一，被远东国际军事法庭定性为反人类罪行。`,
    `1937 年淞沪会战后，日军分三路进逼南京。12 月 13 日晨，日军攻入南京城，一场长达四十余天的浩劫由此开始。暴行最惨烈的时期，是 12 月 12 日至 21 日。`,
    `历史不会因时代变迁而改变，事实也不会因巧舌抵赖而消失。`,`余天`,`屠杀持续`,`周`,`主要暴行期`,`建筑被毁`,`秒`,`平均遇难间隔`,
    `资料来源：侵华日军南京大屠杀遇难同胞纪念馆 · 百度百科"南京大屠杀"词条`,
    `数字里的沉痛`,`遇难同胞`,`南京审判战犯军事法庭判决书认定`,`案`,`集体屠杀`,`19 万余人，判决书记录在案`,`零散屠杀`,`15 万余人，经慈善机关收埋`,`次`,`东京审判开庭`,`419 名证人 · 4336 件证据`,`位`,`在世幸存者`,`截至 2026 年 12 月登记在册`,`万+`,`馆藏文物史料`,`件（套），守护历史真相`,
    `资料来源：求是网《南京大屠杀死难者人数不容篡改》· 纪念馆 2026 年新征文物史料发布会`,
    `历史时间线`,`九一八事变`,`日本侵占中国东北，揭开侵华战争序幕。`,`卢沟桥事变`,`全面抗战爆发，中国人民抗日战争由局部走向全面。`,`淞沪会战`,`中国军队坚守约三个月，粉碎日军"三个月灭亡中国"的迷梦。`,`安全区成立`,`二十余位西方侨民成立南京安全区国际委员会，庇护难民。`,`南京沦陷`,`日军攻入南京城，开始了长达四十余天的惨绝人寰的大屠杀。`,`暴行渐止`,`暴行外泄、国际压力骤增，日军签发通牒整肃军纪，大规模屠杀渐趋停止。`,`日军投降`,`中国战区日军投降签字仪式在南京举行。`,`正义审判`,`东京审判与南京审判对侵略罪行作出清算，松井石根、谷寿夫等伏法。`,`遇难者名单墙`,`纪念馆建立名单墙，初刻 3000 个姓名，象征 30 万遇难同胞。`,`国家公祭日`,`全国人大常委会将每年 12 月 13 日设立为南京大屠杀死难者国家公祭日。`,`世界记忆名录`,`《南京大屠杀档案》列入联合国教科文组织《世界记忆名录》。`,`第十三个公祭日`,`以国之名，祭我同胞。警钟长鸣，吾辈自强。`,
    `幸存者证言`,`见证者在凋零，证言却永远留存。每一次讲述，都是把伤疤再揭开一次给别人看。`,
    `我老了，但是我还要讲。我活着一天，就要做一天历史的证人。`,`夏淑琴`,`1937 年时 8 岁 · 全家九口七人遇难`,
    `哪怕赔我一分钱，也要日本人承认他们的罪行。`,`李秀英`,`身中 30 余刀幸存 · 2004 年去世`,
    `有我们这些幸存者在，侵略历史想赖是赖不掉的。我们回忆这段历史，是要让侵略者承认、反省这段历史。`,`阮定东`,`2026 年 12 月 3 日去世 · 享年 89 岁`,
    `要记住历史，不要记住仇恨。`,`临终遗言`,
    `日本兵抓住当地居民高乃生、邓银苟等八人，让他们把被打死的两匹马挖坑埋掉，然后把八个人绑在板凳上，砍下头来祭马，尸体有找到的，有没找到的……`,`张春山`,`见证人 · 1984 年证言时 84 岁 · 时值下雪天`,
    `我亲眼目睹日本兵砍下人头后，把头扔在马坟前，血满地……有个木匠被逼着给死马做了两个木牌，写着马的名字，牌子做完后，他也被杀了。`,`朱成福`,`见证人 · 1984 年原始证言`,
    `资料来源：新华日报《外婆的 89 年》· 新华社 · 纪念馆公众号 · 搜狐报道《南京大屠杀见证人揭露日军"杀人祭马"暴行》（雨花台区 1984 年 18 盒原始证言录音）`,
    `铁证如山`,`第三方记录`,`加害方自证`,`司法判决`,
    `拉贝日记`,`德国人约翰·拉贝，南京安全区国际委员会主席。其住所最多容纳 600 多名难民。他在日记中写道："对这种残酷的暴行是不能沉默的！"`,
    `魏特琳日记`,`美国传教士明妮·魏特琳在金陵女子文理学院设立妇女儿童难民收容所，保护上万名中国妇女。日记记录了日军的系统性暴行。`,
    `马吉影像`,`美国牧师约翰·马吉用 16 毫米摄影机秘密拍下多卷胶片，是迄今发现的唯一由留守欧美人士拍摄的动态影像，并赴东京审判出庭作证。`,
    `2015 年 10 月 9 日，《南京大屠杀档案》（含程瑞芳日记、贝德士文献、马吉胶片母片等）列入联合国教科文组织《世界记忆名录》。`,
    `中岛今朝吾日记`,`日军第十六师团长中岛今朝吾写道："既然采取不俘虏的方针，便决定从一端开始处理掉……仅佐佐木部队就'处理'了约 15000 人。"`,
    `村田芳夫家书`,`1938 年 1 月 8 日，日本士兵村田芳夫在给父亲的信中写道："每天都在用日本刀斩杀中国败残兵或伤兵，并且把尸体全部抛入扬子江冲走，真痛快。"`,
    `大每小学生新闻`,`面向日本小学生的报纸连续报道"百人斩竞赛"：向井敏明与野田毅从 86:65 一路杀到 106:105，并宣扬"千人斩誓言"，证明暴行在日本国内家喻户晓。`,
    `日军相册`,`日军军官助川静二的 6 本私人相册、伏木保之的 20 本手写日志等，由侵略者自己留下，是进攻南京、毒气战与暴行的第一手证据。`,
    `东京审判`,`远东国际军事法庭判决书以"攻击南京""南京大屠杀"两个专章认定暴行：日军在占领后最初六周内屠杀平民和俘虏 20 万人以上，且不含被抛江、焚毁的尸体。松井石根被处绞刑。`,
    `南京审判`,`中国南京军事法庭判决书认定：集体屠杀 28 案 19 万余人，零散屠杀 15 万余具，"被害总数达三十万人以上"。谷寿夫、"百人斩"刽子手等被判死刑。`,
    `铁案定性`,`南京大屠杀是日本军国主义犯下的残暴罪行，早已被东京审判明确认定为"屠杀"而非所谓"事件"，这是历史事实，也是历史定论，不容任何歪曲、模糊。`,
    `资料来源：中央党史和文献研究院《南京大屠杀铁案不容篡改》· 光明日报 · 纪念馆官网`,
    `屠城铁证`,`以下影像真实记录了 1937 年南京的浩劫，画面令人沉痛。它们是被日军刻意掩盖、却被幸存者与第三方冒着生命危险保存下来的铁证——正视苦难，是为了不让真相湮灭，为了铭记历史、珍爱和平。`,
    `以下内容包含遇难者遗体等惨烈画面，可能引起不适，请做好心理准备。`,`影像待载入`,`详见下方来源链接`,
    `焚烧灭证`,`日军将屠杀后的遇难者遗体浇上汽油焚烧，妄图掩盖罪行。暴行留下的证据，反而成为钉死侵略者的铁证。`,`1937—1938 年 · 历史档案照片 · 公有领域`,
    `收殓掩埋`,`南京红卍字会成员正在收尸、掩埋遇难者。当时城中尸横遍野，慈善机构冒着危险收敛遗骸。`,
    `"百人斩"竞赛`,`日本《东京日日新闻》刊登两名日军军官进行杀人比赛的报道。这张加害方的自证照片，战后成为审判的铁证。`,`1937 年 · 日本报刊原件 · 公有领域`,
    `无人收敛的遗骸`,`从高处俯瞰，遇难者遗体散落在地面，无人收殓。浩劫之后，死难者仍不得安宁。`,
    `持刀的士兵`,`侵华日军士兵手持军刀的留影。刀锋之下，是无数手无寸铁的平民。加害者镜头里的从容，恰是暴行最冷的注脚。`,`1937 年 · 历史档案照片`,
    `江岸的遇难者`,`江岸边层层堆积的遇难者遗体。曾经的码头与滩涂，成了三十万同胞最后的归处。江水无声，见证着那场浩劫。`,`1937—1938 年 · 历史档案照片`,
    `刺刀之下`,`日军士兵正以刺刀残害手无寸铁的中国百姓。这样的画面，在当时被当作"战果"拍下，如今成了不可抵赖的罪证。`,
    `"杀人祭马"的见证`,`被残害的遇难者头颅。幸存见证人张春山、朱成福证言：日军砍下人头"祭马"，将头颅扔在马坟前，"血满地"。这张照片，与口述彼此印证。`,`1937 年 · 历史档案照片 · 纪念馆征集的证言配套影像`,
    `暴行现场`,`几名日军士兵围住一名中国百姓施暴。那一刻的挣扎与呼号，早已湮灭在时间里，只剩下这张照片替他们发声。`,
    `影像来源：历史档案照片 · 百度百科收录 · 搜狐报道《南京大屠杀见证人揭露日军"杀人祭马"暴行》（2017.12.09） &nbsp;|&nbsp; 部分影像版权归原权利人所有，仅作非商业纪念、教育用途 &nbsp;|&nbsp; 正视苦难，铭记历史，珍爱和平`,
    `铭记与传承`,`1995 年建，初刻 3000 个遇难者姓名，象征 30 万遇难同胞。30 多年来历经增刻，名字已增至一万余个。2017 年起，每年公祭日由志愿者一笔一画描新。`,
    `人`,`历史记忆传承人`,`已完成五批认证，幸存者后代接过讲述的接力棒。`,`每年此日 10 时举行公祭仪式，防空警报鸣响，全民默哀一分钟。`,`国家与地区`,`《日本侵华南京大屠杀研究》多语种杂志发行覆盖 50 多个国家和地区。`,
    `"铭记历史，不是为了延续仇恨，而是为了汲取教训，守护来之不易的和平。"`,`—— 纪念馆馆长 周峰`,`"忘记过去的苦难可能招致未来的灾祸。"`,`—— 中国法官 梅汝璈`,
    `以 国 之 名 · 祭 我 同 胞`,`为遇难同胞默哀`,`每 12 秒，就有一个生命在这六周里逝去。`,`请停留片刻，为 30 万以上遇难同胞低头默哀。`,`点亮烛光 · 默哀一分钟`,`鸣响防空警报时，无论你在哪里、正在做什么，请停下一分钟。`,
    `默 哀`,`向南京大屠杀死难者致哀`,`结束默哀`,
    `铭记历史 &nbsp;·&nbsp; 珍爱和平 &nbsp;·&nbsp; 吾辈自强`,`资料来源`,`侵华日军南京大屠杀遇难同胞纪念馆官网`,`求是网 · 遇难者人数不容篡改`,`中央党史和文献研究院 · 铁案不容篡改`,`南京大屠杀档案 · 世界记忆名录`,
    `本站为非商业性质的历史教育纪念页面，史料均引自公开权威来源，旨在铭记历史、珍爱和平。`,`南京大屠杀死难者国家公祭日 · 12 月 13 日`
  ];

  const TW = [
    `銘記 · 南京大屠殺死難者紀念`,`銘記南京`,`史實`,`數據`,`時間線`,`證言`,`鐵證`,`影像`,`銘記`,
    `一九三七年十二月十三日`,`南京大屠殺`,`萬以上`,`遇難同胞 · 平均每 12 秒逝去一個生命`,
    `"昭昭前事，惕惕後人；警鐘長鳴，吾輩自強。"`,`向下 · 走進歷史`,`以 國 之 名 · 祭 我 同 胞`,
    `那段不能忘卻的歷史`,
    `南京大屠殺，是 1937 年 12 月 13 日至 1938 年 1 月約六週內，侵華日軍攻陷南京後，對平民和放下武器的戰俘實施的屠殺、強姦、縱火、搶劫等暴行的統稱，是二戰史上「三大慘案」之一，被遠東國際軍事法庭定性為反人類罪行。`,
    `1937 年淞滬會戰後，日軍分三路進逼南京。12 月 13 日晨，日軍攻入南京城，一場長達四十餘天的浩劫由此開始。暴行最慘烈的時期，是 12 月 12 日至 21 日。`,
    `歷史不會因時代變遷而改變，事實也不會因巧舌抵賴而消失。`,`餘天`,`屠殺持續`,`週`,`主要暴行期`,`建築被毀`,`秒`,`平均遇難間隔`,
    `資料來源：侵華日軍南京大屠殺遇難同胞紀念館 · 百度百科「南京大屠殺」詞條`,
    `數字裡的沉痛`,`遇難同胞`,`南京審判戰犯軍事法庭判決書認定`,`案`,`集體屠殺`,`19 萬餘人，判決書記錄在案`,`零散屠殺`,`15 萬餘人，經慈善機關收埋`,`次`,`東京審判開庭`,`419 名證人 · 4336 件證據`,`位`,`在世倖存者`,`截至 2026 年 12 月登記在冊`,`萬+`,`館藏文物史料`,`件（套），守護歷史真相`,
    `資料來源：求是網《南京大屠殺死難者人數不容篡改》· 紀念館 2026 年新徵文物史料發布會`,
    `歷史時間線`,`九一八事變`,`日本侵占中國東北，揭開侵華戰爭序幕。`,`盧溝橋事變`,`全面抗戰爆發，中國人民抗日戰爭由局部走向全面。`,`淞滬會戰`,`中國軍隊堅守約三個月，粉碎日軍「三個月滅亡中國」的迷夢。`,`安全區成立`,`二十餘位西方僑民成立南京安全區國際委員會，庇護難民。`,`南京淪陷`,`日軍攻入南京城，開始了長達四十餘天的慘絕人寰的大屠殺。`,`暴行漸止`,`暴行外洩、國際壓力驟增，日軍簽發通牒整肅軍紀，大規模屠殺漸趨停止。`,`日軍投降`,`中國戰區日軍投降簽字儀式在南京舉行。`,`正義審判`,`東京審判與南京審判對侵略罪行作出清算，松井石根、谷壽夫等伏法。`,`遇難者名單牆`,`紀念館建立名單牆，初刻 3000 個姓名，象徵 30 萬遇難同胞。`,`國家公祭日`,`全國人大常委會將每年 12 月 13 日設立為南京大屠殺死難者國家公祭日。`,`世界記憶名錄`,`《南京大屠殺檔案》列入聯合國教科文組織《世界記憶名錄》。`,`第十三個公祭日`,`以國之名，祭我同胞。警鐘長鳴，吾輩自強。`,
    `倖存者證言`,`見證者在凋零，證言卻永遠留存。每一次講述，都是把傷疤再揭開一次給別人看。`,
    `我老了，但是我還要講。我活著一天，就要做一天歷史的證人。`,`夏淑琴`,`1937 年時 8 歲 · 全家九口七人遇難`,
    `哪怕賠我一分錢，也要日本人承認他們的罪行。`,`李秀英`,`身中 30 餘刀倖存 · 2004 年去世`,
    `有我們這些倖存者在，侵略歷史想賴是賴不掉的。我們回憶這段歷史，是要讓侵略者承認、反省這段歷史。`,`阮定東`,`2026 年 12 月 3 日去世 · 享年 89 歲`,
    `要記住歷史，不要記住仇恨。`,`臨終遺言`,
    `日本兵抓住當地居民高乃生、鄧銀苟等八人，讓他們把被打死的兩匹馬挖坑埋掉，然後把八個人綁在板凳上，砍下頭來祭馬，屍體有找到的，有沒找到的……`,`張春山`,`見證人 · 1984 年證言時 84 歲 · 時值下雪天`,
    `我親眼目睹日本兵砍下人頭後，把頭扔在馬墳前，血滿地……有個木匠被逼著給死馬做了兩個木牌，寫著馬的名字，牌子完成後，他也被殺了。`,`朱成福`,`見證人 · 1984 年原始證言`,
    `資料來源：新華日報《外婆的 89 年》· 新華社 · 紀念館公眾號 · 搜狐報導《南京大屠殺見證人揭露日軍「殺人祭馬」暴行》（雨花台區 1984 年 18 盒原始證言錄音）`,
    `鐵證如山`,`第三方記錄`,`加害方自證`,`司法判決`,
    `拉貝日記`,`德國人約翰·拉貝，南京安全區國際委員會主席。其住所最多容納 600 多名難民。他在日記中寫道：「對這種殘酷的暴行是不能沉默的！」`,
    `魏特琳日記`,`美國傳教士明妮·魏特琳在金陵女子文理學院設立婦女兒童難民收容所，保護上萬名中國婦女。日記記錄了日軍的系統性暴行。`,
    `馬吉影像`,`美國牧師約翰·馬吉用 16 毫米攝影機秘密拍下多卷膠片，是迄今發現的唯一由留守歐美人士拍攝的動態影像，並赴東京審判出庭作證。`,
    `2015 年 10 月 9 日，《南京大屠殺檔案》（含程瑞芳日記、貝德士文獻、馬吉膠片母片等）列入聯合國教科文組織《世界記憶名錄》。`,
    `中島今朝吾日記`,`日軍第十六師團長中島今朝吾寫道：「既然採取不俘虜的方針，便決定從一端開始處理掉……僅佐佐木部隊就『處理』了約 15000 人。」`,
    `村田芳夫家書`,`1938 年 1 月 8 日，日本士兵村田芳夫在給父親的信中寫道：「每天都在用日本刀斬殺中國敗殘兵或傷兵，並且把屍體全部拋入揚子江沖走，真痛快。」`,
    `大每小學生新聞`,`面向日本小學生的報紙連續報導「百人斬競賽」：向井敏明與野田毅從 86:65 一路殺到 106:105，並宣揚「千人斬誓言」，證明暴行在日本國內家喻戶曉。`,
    `日軍相冊`,`日軍軍官助川靜二的 6 本私人相冊、伏木保之的 20 本手寫日誌等，由侵略者自己留下，是進攻南京、毒氣戰與暴行的第一手證據。`,
    `東京審判`,`遠東國際軍事法庭判決書以「攻擊南京」「南京大屠殺」兩個專章認定暴行：日軍在占領後最初六週內屠殺平民和俘虜 20 萬人以上，且不含被拋江、焚毀的屍體。松井石根被處絞刑。`,
    `南京審判`,`中國南京軍事法庭判決書認定：集體屠殺 28 案 19 萬餘人，零散屠殺 15 萬餘具，「被害總數達三十萬人以上」。谷壽夫、「百人斬」劊子手等被判死刑。`,
    `鐵案定性`,`南京大屠殺是日本軍國主義犯下的殘暴罪行，早已被東京審判明確認定為「屠殺」而非所謂「事件」，這是歷史事實，也是歷史定論，不容任何歪曲、模糊。`,
    `資料來源：中央黨史和文獻研究院《南京大屠殺鐵案不容篡改》· 光明日報 · 紀念館官網`,
    `屠城鐵證`,`以下影像真實記錄了 1937 年南京的浩劫，畫面令人沉痛。它們是被日軍刻意掩蓋、卻被倖存者與第三方冒著生命危險保存下來的鐵證——正視苦難，是為了不讓真相湮滅，為了銘記歷史、珍愛和平。`,
    `以下內容包含遇難者遺體等慘烈畫面，可能引起不適，請做好心理準備。`,`影像待載入`,`詳見下方來源連結`,
    `焚燒滅證`,`日軍將屠殺後的遇難者遺體澆上汽油焚燒，妄圖掩蓋罪行。暴行留下的證據，反而成為釘死侵略者的鐵證。`,`1937—1938 年 · 歷史檔案照片 · 公有領域`,
    `收殮掩埋`,`南京紅卍字會成員正在收屍、掩埋遇難者。當時城中屍橫遍野，慈善機構冒著危險收斂遺骸。`,
    `「百人斬」競賽`,`日本《東京日日新聞》刊登兩名日軍軍官進行殺人比賽的報導。這張加害方的自證照片，戰後成為審判的鐵證。`,`1937 年 · 日本報刊原件 · 公有領域`,
    `無人收斂的遺骸`,`從高處俯瞰，遇難者遺體散落在地面，無人收殮。浩劫之後，死難者仍不得安寧。`,
    `持刀的士兵`,`侵華日軍士兵手持軍刀的留影。刀鋒之下，是無數手無寸鐵的平民。加害者鏡頭裡的從容，恰是暴行最冷的註腳。`,`1937 年 · 歷史檔案照片`,
    `江岸的遇難者`,`江岸邊層層堆積的遇難者遺體。曾經的碼頭與灘塗，成了三十萬同胞最後的歸處。江水無聲，見證著那場浩劫。`,`1937—1938 年 · 歷史檔案照片`,
    `刺刀之下`,`日軍士兵正以刺刀殘害手無寸鐵的中國百姓。這樣的畫面，在當時被當作「戰果」拍下，如今成了不可抵賴的罪證。`,
    `「殺人祭馬」的見證`,`被殘害的遇難者頭顱。倖存見證人張春山、朱成福證言：日軍砍下人頭「祭馬」，將頭顱扔在馬墳前，「血滿地」。這張照片，與口述彼此印證。`,`1937 年 · 歷史檔案照片 · 紀念館徵集的證言配套影像`,
    `暴行現場`,`幾名日軍士兵圍住一名中國百姓施暴。那一刻的掙扎與呼號，早已湮滅在時間裡，只剩下這張照片替他們發聲。`,
    `影像來源：歷史檔案照片 · 百度百科收錄 · 搜狐報導《南京大屠殺見證人揭露日軍「殺人祭馬」暴行》（2017.12.09） · 部分影像版權歸原權利人所有，僅作非商業紀念、教育用途 · 正視苦難，銘記歷史，珍愛和平`,
    `銘記與傳承`,`1995 年建，初刻 3000 個遇難者姓名，象徵 30 萬遇難同胞。30 多年來歷經增刻，名字已增至一萬餘個。2017 年起，每年公祭日由志願者一筆一畫描新。`,
    `人`,`歷史記憶傳承人`,`已完成五批認證，倖存者後代接過講述的接力棒。`,`每年此日 10 時舉行公祭儀式，防空警報鳴響，全民默哀一分鐘。`,`國家與地區`,`《日本侵華南京大屠殺研究》多語種雜誌發行覆蓋 50 多個國家和地區。`,
    `"銘記歷史，不是為了延續仇恨，而是為了汲取教訓，守護來之不易的和平。"`,`—— 紀念館館長 周峰`,`"忘記過去的苦難可能招致未來的災禍。"`,`—— 中國法官 梅汝璈`,
    `以 國 之 名 · 祭 我 同 胞`,`為遇難同胞默哀`,`每 12 秒，就有一個生命在這六週裡逝去。`,`請停留片刻，為 30 萬以上遇難同胞低頭默哀。`,`點亮燭光 · 默哀一分鐘`,`鳴響防空警報時，無論你在哪裡、正在做什麼，請停下一分鐘。`,
    `默 哀`,`向南京大屠殺死難者致哀`,`結束默哀`,
    `銘記歷史 · 珍愛和平 · 吾輩自強`,`資料來源`,`侵華日軍南京大屠殺遇難同胞紀念館官網`,`求是網 · 遇難者人數不容篡改`,`中央黨史和文獻研究院 · 鐵案不容篡改`,`南京大屠殺檔案 · 世界記憶名錄`,
    `本站為非商業性質的歷史教育紀念頁面，史料均引自公開權威來源，旨在銘記歷史、珍愛和平。`,`南京大屠殺死難者國家公祭日 · 12 月 13 日`
  ];

  const EN = [
    `Remember · In Memory of the Nanjing Massacre Victims`,`Remember Nanjing`,`History`,`Figures`,`Timeline`,`Testimonies`,`Evidence`,`Images`,`Remembrance`,
    `December 13, 1937`,`The Nanjing Massacre`,`0,000+`,`Fellow victims · one life lost every 12 seconds on average`,
    `"Let the past be a warning to posterity; let the alarm bell ring forever, and may our generation grow strong."`,`Scroll down · Step into history`,`IN THE NAME OF THE NATION · MOURNING OUR COMPATRIOTS`,
    `The History We Must Not Forget`,
    `The Nanjing Massacre refers to the killing, rape, arson and looting committed by invading Japanese forces against civilians and disarmed prisoners of war in the roughly six weeks from 13 December 1937 to January 1938, after the fall of Nanjing. Known as one of the "three great massacres" of the Second World War, it was defined as a crime against humanity by the International Military Tribunal for the Far East.`,
    `After the Battle of Shanghai in 1937, Japanese forces advanced on Nanjing from three directions. On the morning of 13 December they entered the city, beginning a catastrophe that lasted more than forty days. The atrocities were at their most brutal between 12 and 21 December.`,
    `History does not change with the passage of time, nor do facts vanish because of glib denials.`,`days`,`Duration of the massacre`,`weeks`,`Main period of atrocities`,`Buildings destroyed`,`seconds`,`Average interval between deaths`,
    `Sources: Memorial Hall of the Victims in Nanjing Massacre by Japanese Invaders · Baidu Encyclopedia entry "Nanjing Massacre"`,
    `Grief in Numbers`,`Fellow victims`,`As determined by the verdict of the Nanjing War Crimes Military Tribunal`,`cases`,`Mass killings`,`Over 190,000, recorded in the verdict`,`Scattered killings`,`Over 150,000, buried by charitable organizations`,`sessions`,`Tokyo Trial sessions`,`419 witnesses · 4,336 pieces of evidence`,`persons`,`Living survivors`,`Registered as of December 2026`,`0,000+`,`Collection artifacts and archives`,`items (sets), safeguarding historical truth`,
    `Sources: Qiushi, "The Death Toll of the Nanjing Massacre Cannot Be Distorted" · Memorial Hall's 2026 conference on newly collected artifacts and archives`,
    `Historical Timeline`,`September 18 Incident`,`Japan occupied Northeast China, raising the curtain on its war of aggression.`,`Marco Polo Bridge Incident`,`Full-scale war of resistance broke out; the Chinese people's struggle shifted from local to nationwide.`,`Battle of Shanghai`,`Chinese forces held their ground for about three months, shattering Japan's dream of "conquering China in three months."`,`Safety Zone Established`,`More than twenty Western residents formed the International Committee for the Nanking Safety Zone to shelter refugees.`,`Fall of Nanjing`,`Japanese troops entered the city, beginning a massacre of unprecedented cruelty that lasted more than forty days.`,`Atrocities Subside`,`As news of the atrocities leaked out and international pressure mounted, Japanese command issued orders to restore discipline and the mass killings gradually ceased.`,`Japanese Surrender`,`The surrender ceremony of Japanese forces in the China Theater was held in Nanjing.`,`Trials for Justice`,`The Tokyo and Nanjing Trials reckoned with the crimes of aggression; Matsui Iwane, Tani Hisao and others were executed.`,`Wall of Names`,`The memorial built a Wall of Names, initially inscribed with 3,000 names to symbolize 300,000 victims.`,`National Memorial Day`,`The Standing Committee of the National People's Congress designated 13 December each year as the National Memorial Day for the Nanjing Massacre victims.`,`Memory of the World Register`,`The Nanjing Massacre Archives were inscribed on UNESCO's Memory of the World Register.`,`The 13th Memorial Day`,`In the name of the nation, we mourn our compatriots. Let the alarm bell ring forever; may our generation grow strong.`,
    `Survivor Testimonies`,`The witnesses are passing away, but their testimonies endure forever. Every retelling reopens the wound for all to see.`,
    `I am old, but I will keep speaking. As long as I live, I will be a witness to history.`,`Xia Shuqin`,`Aged 8 in 1937 · seven of nine family members killed`,
    `Even if they paid me a single coin, I would still want the Japanese to admit their crimes.`,`Li Xiuying`,`Survived more than 30 stab wounds · died in 2004`,
    `As long as we survivors remain, the history of aggression cannot be denied. We recall this history so that the aggressors will acknowledge and reflect on it.`,`Ruan Dingdong`,`Died 3 December 2026 · aged 89`,
    `Remember history, but do not remember hatred.`,`Last words`,
    `Japanese soldiers seized eight local residents including Gao Naisheng and Deng Yin'gou, forced them to dig a pit and bury two horses killed by stray bullets, then tied the eight to benches and beheaded them to sacrifice to the horses. Some bodies were recovered, others never were...`,`Zhang Chunshan`,`Witness · 84 years old when giving testimony in 1984 · a snowy day`,
    `I witnessed with my own eyes that after the Japanese soldiers beheaded people, they threw the heads before the horses' graves, blood covering the ground... A carpenter was forced to make two wooden tablets for the dead horses, inscribed with the horses' names. When he finished, he was killed too.`,`Zhu Chengfu`,`Witness · original testimony from 1984`,
    `Sources: Xinhua Daily, "Grandmother's 89 Years" · Xinhua News Agency · Memorial Hall official account · Sohu report "Nanjing Massacre Witnesses Reveal Japanese Atrocity of 'Sacrificing People to Horses'" (18 boxes of original testimony recordings, Yuhuatai District, 1984)`,
    `Irrefutable Evidence`,`Third-Party Records`,`Perpetrators' Own Accounts`,`Judicial Verdicts`,
    `The Rabe Diary`,`John Rabe, a German and chairman of the International Committee for the Nanking Safety Zone. His residence sheltered more than 600 refugees at its peak. He wrote in his diary: "One cannot remain silent in the face of such cruel atrocities!"`,
    `The Vautrin Diary`,`American missionary Minnie Vautrin established a shelter for women and children at Ginling College, protecting tens of thousands of Chinese women. Her diary records the systematic atrocities of the Japanese forces.`,
    `The Magee Film`,`American pastor John Magee secretly filmed several reels with a 16mm camera—the only known moving images shot by Westerners who remained in Nanjing—and testified at the Tokyo Trial.`,
    `On 9 October 2015, the Nanjing Massacre Archives—including the Cheng Ruifang diary, the Bates papers and the original Magee film negatives—were inscribed on UNESCO's Memory of the World Register.`,
    `Diary of Nakajima Kesago`,`Nakajima Kesago, commander of the Japanese 16th Division, wrote: "Since we adopted a policy of taking no prisoners, we decided to dispose of them from one end... the Sasaki unit alone 'processed' about 15,000 people."`,
    `Murata Yoshio's Letter Home`,`On 8 January 1938, Japanese soldier Murata Yoshio wrote to his father: "Every day we cut down Chinese defeated soldiers or wounded men with our Japanese swords and throw all the bodies into the Yangtze to be swept away. It is truly exhilarating."`,
    `Osaka Mainichi Elementary School News`,`A newspaper for Japanese schoolchildren repeatedly reported the "hundred-man killing contest": Mukai Toshiaki and Noda Tsuyoshi raced from 86:65 to 106:105 and even proclaimed a "thousand-man killing oath" — proof that the atrocities were common knowledge in Japan.`,
    `Japanese Soldiers' Albums`,`Six private albums of Japanese officer Sukegawa Seiji and twenty handwritten journals by Fuki Yasuyuki, left behind by the aggressors themselves, are first-hand evidence of the attack on Nanjing, gas warfare and the atrocities.`,
    `The Tokyo Trial`,`The judgment of the International Military Tribunal for the Far East devoted two chapters, "Attack on Nanking" and "Nanking Massacre," to the atrocities: in the first six weeks after occupation Japanese forces killed more than 200,000 civilians and prisoners, not counting bodies thrown into the river or burned. Matsui Iwane was hanged.`,
    `The Nanjing Trial`,`The verdict of China's Nanjing War Crimes Military Tribunal found 28 cases of mass killing totalling over 190,000, and over 150,000 scattered killings, stating that "the total number of victims exceeded 300,000." Tani Hisao and the "hundred-man killing" executioners were sentenced to death.`,
    `A Settled Verdict`,`The Nanjing Massacre was a brutal crime committed by Japanese militarism, long ago explicitly ruled by the Tokyo Trial to be a "massacre" rather than a so-called "incident." This is historical fact and a settled conclusion, admitting no distortion or obfuscation.`,
    `Sources: Central Institute of Party History and Literature, "The Nanjing Massacre: An Irrefutable Verdict" · Guangming Daily · Memorial Hall official website`,
    `Evidence of the Massacre`,`The images below truthfully record the 1937 catastrophe in Nanjing; the scenes are heartbreaking. They are irrefutable evidence that Japanese forces sought to conceal but that survivors and third parties risked their lives to preserve — facing the suffering squarely so that the truth will not be erased, so that we remember history and cherish peace.`,
    `The following contains graphic images, including the bodies of victims. It may be disturbing; please prepare yourself.`,`Image loading`,`See source links below`,
    `Burning to Destroy Evidence`,`Japanese forces doused the bodies of massacre victims with gasoline and burned them, attempting to cover up their crimes. The evidence left by the atrocities instead became irrefutable proof convicting the aggressors.`,`1937–1938 · historical archive photo · public domain`,
    `Collecting and Burying the Dead`,`Members of the Nanjing Red Swastika Society collect and bury the victims. Bodies lay everywhere in the city, and charitable organizations braved danger to recover the remains.`,
    `"Hundred-Man Killing" Contest`,`Japan's Tokyo Nichi Nichi Shimbun ran reports of two Japanese officers competing to kill. This photograph, the perpetrators' own testimony, became irrefutable evidence at the postwar trials.`,`1937 · original Japanese newspaper · public domain`,
    `Uncollected Remains`,`Seen from above, the victims' bodies lie scattered on the ground, uncollected. Even after the catastrophe, the dead are granted no peace.`,
    `Soldiers with Swords`,`A posed photograph of Japanese soldiers holding swords. Beneath the blades were countless unarmed civilians. The composure in the perpetrators' lens is the coldest footnote to the atrocities.`,`1937 · historical archive photo`,
    `Victims by the River`,`Victims' bodies piled in layers along the riverbank. The former docks and mudflats became the final resting place of 300,000 compatriots. The river flows silently, witnessing that catastrophe.`,`1937–1938 · historical archive photo`,
    `Under the Bayonet`,`Japanese soldiers are attacking unarmed Chinese civilians with bayonets. Such scenes were photographed at the time as "feats of battle"; today they are undeniable evidence of guilt.`,
    `Witness to "Sacrificing People to Horses"`,`The severed head of a victim. Survivor-witnesses Zhang Chunshan and Zhu Chengfu testified that Japanese soldiers beheaded people to "sacrifice to horses," throwing the heads before the horses' graves, "blood covering the ground." This photograph corroborates their oral accounts.`,`1937 · historical archive photo · testimony-related image collected by the memorial`,
    `Scene of Atrocity`,`Several Japanese soldiers surround and attack a Chinese civilian. The struggle and cries of that moment have long been swallowed by time; only this photograph speaks for them.`,
    `Image sources: historical archive photos · via Baidu Encyclopedia · Sohu report "Nanjing Massacre Witnesses Reveal Japanese Atrocity of 'Sacrificing People to Horses'" (2017.12.09) · Copyright of some images belongs to their original holders, used only for non-commercial memorial and educational purposes · Facing suffering, remembering history, cherishing peace`,
    `Remembrance and Legacy`,`Built in 1995, the Wall was first inscribed with 3,000 names of victims, symbolizing 300,000 compatriots. Over more than 30 years, further names were added, now exceeding ten thousand. Since 2017, volunteers have repainted each name stroke by stroke on every Memorial Day.`,
    `people`,`Keepers of Historical Memory`,`Five rounds of certification have been completed; descendants of survivors have taken up the baton of telling the story.`,`At 10 a.m. on this day each year, a memorial ceremony is held, air-raid sirens sound, and the whole nation observes a minute of silence.`,`Countries and Regions`,`The multilingual journal "Journal of Nanjing Massacre Studies" circulates in more than 50 countries and regions.`,
    `"We remember history not to perpetuate hatred, but to learn lessons and safeguard a hard-won peace."`,`— Zhou Feng, Director of the Memorial Hall`,`"Forgetting the suffering of the past may invite calamity in the future."`,`— Mei Ju-ao, Chinese judge`,
    `IN THE NAME OF THE NATION · MOURNING OUR COMPATRIOTS`,`A Moment of Silence for the Victims`,`Every 12 seconds, a life was lost during those six weeks.`,`Please pause a moment and bow your head in silence for the more than 300,000 victims.`,`Light a Candle · One Minute of Silence`,`When the air-raid siren sounds, wherever you are and whatever you are doing, please stop for one minute.`,
    `SILENCE`,`In Memory of the Nanjing Massacre Victims`,`End Silence`,
    `Remember history · Cherish peace · Strengthen ourselves`,`Sources`,`Memorial Hall of the Victims in Nanjing Massacre by Japanese Invaders — official site`,`Qiushi · The victim count cannot be distorted`,`Central Institute of Party History and Literature · An irrefutable verdict`,`Nanjing Massacre Archives · Memory of the World Register`,
    `This is a non-commercial memorial and historical-education page. All materials are drawn from public, authoritative sources, with the aim of remembering history and cherishing peace.`,`National Memorial Day for Nanjing Massacre Victims · December 13`
  ];

  const JA = [
    `追悼 · 南京大虐殺犠牲者を憶う`,`南京を銘記する`,`歴史`,`数字`,`年表`,`証言`,`鉄証`,`映像`,`追悼`,
    `一九三七年十二月十三日`,`南京大虐殺`,`万人以上`,`犠牲者 · 平均12秒ごとに一つの命が失われる`,
    `「過去を明らかにして後人を戒めよ。警鐘は長く鳴り、我々は自強せよ。」`,`下へスクロール · 歴史の中へ`,`国の名において · 同胞を悼む`,
    `忘れてはならない歴史`,
    `南京大虐殺とは、1937年12月13日から1938年1月までの約六週間、南京陥落後、侵華日軍が平民と武器を捨てた捕虜に対して行った虐殺、強姦、放火、略奪などの暴行の総称である。第二次世界大戦史上の「三大惨案」の一つで、極東国際軍事裁判によって反人道罪と認定された。`,
    `1937年の上海戦後、日軍は三方向から南京に迫った。12月13日朝、日軍は城に侵入し、四十日余りにわたる惨禍が始まった。暴行が最も苛烈だったのは12月12日から21日までである。`,
    `歴史は時代の移ろいによって変わることはなく、事実も巧みな否認によって消えることはない。`,`日余り`,`虐殺の継続`,`週間`,`暴行の主要期間`,`建造物の破壊`,`秒`,`平均死亡間隔`,
    `資料出典：侵華日軍南京大虐殺遇難同胞紀念館 · 百度百科「南京大虐殺」項目`,
    `数字に込められた痛み`,`犠牲者`,`南京裁判戦犯軍事法廷の判決書による認定`,`件`,`集団虐殺`,`19万人余り、判決書に記録`,`散発的虐殺`,`15万人余り、慈善機関により埋葬`,`回`,`東京裁判の開廷`,`419人の証人 · 4336点の証拠`,`人`,`存命の生存者`,`2026年12月現在、登録済み`,`万点以上`,`収蔵文物・史料`,`点（組）、歴史の真実を守る`,
    `資料出典：求是網「南京大虐殺犠牲者数は改竄できない」· 記念館2026年新規収集文物・史料発表会`,
    `歴史年表`,`九一八事変`,`日本は中国東北を占領し、侵華戦争の幕を開いた。`,`盧溝橋事変`,`全面抗戦が勃発し、中国人民の抗日戦争は局地的から全面的へと広がった。`,`上海戦`,`中国軍は約三か月にわたり健闘し、日軍の「三か月で中国を滅ぼす」という妄夢を砕いた。`,`安全区の設置`,`二十人余りの欧米人居留民が南京安全区国際委員会を結成し、難民を保護した。`,`南京陥落`,`日軍が南京城に侵入し、四十日余りにわたる惨絶人寰の大虐殺が始まった。`,`暴行の収束`,`暴行が外部に漏れ国際的な圧力が高まったため、日軍は軍紀を正す命令を出し、大規模な虐殺は次第に停止した。`,`日本軍の降伏`,`中国戦区における日本軍の降伏調印式が南京で行われた。`,`正義の裁判`,`東京裁判と南京裁判は侵略の罪を裁き、松井石根、谷寿夫らは処刑された。`,`犠牲者名簿の壁`,`記念館は名簿の壁を建造し、当初3000名を刻んで30万人の犠牲者を象徴した。`,`国家公祭日`,`全国人大常務委員会は毎年12月13日を南京大虐殺死難者国家公祭日と定めた。`,`世界の記憶`,`「南京大虐殺档案」はユネスコの「世界の記憶」リストに登録された。`,`十三回目の公祭日`,`国の名において同胞を悼む。警鐘は長く鳴り、我々は自強せよ。`,
    `生存者の証言`,`証言者は次第に少なくなっているが、証言は永遠に残る。語るたびに、傷跡を再び開けて人に示すのだ。`,
    `私は老いたが、なお語り続ける。生きている限り、歴史の証人であり続ける。`,`夏淑琴`,`1937年当時8歳 · 家族九人のうち七人が犠牲`,
    `たとえ一銭もらっても、日本人に罪を認めてほしい。`,`李秀英`,`30箇所以上の刃傷を負いながら生存 · 2004年死去`,
    `私たち生存者がいる限り、侵略の歴史は否認できない。この歴史を振り返るのは、侵略者に認めさせ、反省させるためだ。`,`阮定東`,`2026年12月3日死去 · 享年89歳`,
    `歴史を覚えよ、憎しみを覚えるな。`,`臨終の言葉`,
    `日本兵は高乃生、鄧銀苟ら地元住民八人を捕らえ、流弾で死んだ二頭の馬を穴を掘って埋めさせ、その後八人を椅子に縛り、馬に供えるため首を切った。遺体は見つかったものもあれば、見つからないものもあった……`,`張春山`,`証言者 · 1984年証言時84歳 · 雪の降る日`,
    `私は目の前で、日本兵が首を切った後、その頭を馬の墓の前に投げ捨てるのを見た。地面は血で満ちた……ある大工は死んだ馬のために馬の名前を書いた木札を二つ作らされ、作り終えると彼も殺された。`,`朱成福`,`証言者 · 1984年の一次的証言`,
    `資料出典：新華日報「祖母の89年」· 新華社 · 記念館公式アカウント · 搜狐報道「南京大虐殺の証言者が日軍の『馬への生贄』暴行を告発」（雨花台区、1984年、18箱の一次的証言録音）`,
    `鉄証如山`,`第三者の記録`,`加害者自身の証言`,`司法判決`,
    `ラーベ日記`,`ドイツ人ヨハン・ラーベは南京安全区国際委員会の議長だった。その邸宅には最大600人余りの難民を収容した。日記には「このような残酷な暴行に対して沈黙することはできない！」と記されている。`,
    `ワートリン日記`,`アメリカ人宣教師ミニー・ワートリンは金陵女子文理学院に女性と子どもの難民収容所を設け、一万以上の中国女性を守った。日記は日軍の組織的な暴行を記録している。`,
    `マギーの映像`,`アメリカ人牧師ジョン・マギーは16ミリカメラで秘密に複数のフィルムを撮影した。これは南京に留まった欧米人が撮った唯一の動画映像であり、彼は東京裁判に出廷して証言した。`,
    `2015年10月9日、「南京大虐殺档案」（程瑞芳の日記、ベイツ文書、マギー原版フィルムなどを含む）がユネスコの「世界の記憶」リストに登録された。`,
    `中島今朝吾の日記`,`日軍第十六師団長中島今朝吾は「俘虜を取らない方針を採った以上、一端から始めて始末することにした……佐々木部隊だけで約一万五千人を『処理』した」と書いた。`,
    `村田芳夫の手紙`,`1938年1月8日、日本兵村田芳夫は父への手紙に「毎日、日本刀で中国の敗残兵や負傷兵を斬り、遺体をすべて揚子江に投げ込んで流している。実に痛快だ」と書いた。`,
    `大毎小学生新聞`,`日本の小学生向け新聞は「百人斬り競争」を連続報道した。向井敏明と野田毅は86対65から106対105まで殺害数を競い、「千人斬りの誓い」まで喧伝し、暴行が日本国内で周知の事実であったことを示している。`,
    `日本兵のアルバム`,`日軍将校助川静二の私的アルバム六冊、伏木保之の手書き日誌二十冊などは、侵略者自身が残したもので、南京攻撃、毒ガス戦、暴行の一次資料である。`,
    `東京裁判`,`極東国際軍事裁判の判決書は「南京攻撃」「南京大虐殺」の二章で暴行を認定した。占領後最初の六週間で日軍は二十万人以上の平民と捕虜を虐殺し、川に投げ込まれ焼却された遺体は含まない。松井石根は絞首刑に処された。`,
    `南京裁判`,`中国南京軍事法廷の判決書は、集団虐殺二十八件十九万人余り、散発的虐殺十五万体余りを認定し、「被害総数は三十万人以上に達する」と記した。谷寿夫や「百人斬り」の実行犯らは死刑を言い渡された。`,
    `動かぬ定論`,`南京大虐殺は日本軍国主義が犯した残虐な罪であり、東京裁判によって「事件」ではなく「虐殺」と明確に認定されている。これは歴史的事実であり、動かぬ定論であって、いかなる歪曲や曖昧化も許されない。`,
    `資料出典：中央党史和文献研究院「南京大虐殺の鉄案は改竄できない」· 光明日報 · 記念館公式サイト`,
    `虐殺の鉄証`,`以下の映像は1937年の南京の惨禍を真実に記録したもので、その光景は痛ましい。日軍が意図的に隠蔽しようとしたものを、生存者と第三者が命がけで守り残した鉄証である。苦難に正面から向き合うことは、真実が埋もれないようにし、歴史を銘記し平和を大切にするためだ。`,
    `以下の内容には犠牲者の遺体など過酷な映像が含まれます。不快感を与える可能性がありますので、ご覚悟の上でご覧ください。`,`画像読み込み中`,`下記の出典リンクを参照`,
    `焼却による証拠隠滅`,`日軍は虐殺後の犠牲者の遺体にガソリンをかけて燃やし、罪を隠そうとした。しかし暴行が残した証拠は、かえって侵略者を断罪する鉄証となった。`,`1937–1938年 · 歴史資料写真 · パブリックドメイン`,
    `遺体の収容と埋葬`,`南京紅卍字会のメンバーが遺体を収容し埋葬している。城内には遺体があちこちに横たわり、慈善団体は危険を冒して遺骨を収容した。`,
    `「百人斬り」競争`,`日本の「東京日日新聞」は两名の日軍将校による殺人競争を報道した。加害者自身の証拠となるこの写真は、戦後の裁判で鉄証となった。`,`1937年 · 日本の新聞原紙 · パブリックドメイン`,
    `収容されない遺骸`,`高所から見下ろすと、犠牲者の遺体が地面に散らばり、誰も収容していない。惨禍の後も、死者は安らぐことがない。`,
    `刀を持つ兵士`,`軍刀を手にした侵華日軍兵士の記念写真。刃の下には、無抵抗の平民が無数にいた。加害者のレンズに映った悠然さは、暴行の最も冷たい注釈である。`,`1937年 · 歴史資料写真`,
    `川辺の犠牲者`,`川辺に層をなして積み重ねられた犠牲者の遺体。かつての波止場と干潟は、三十万人の同胞の最後の行き着く場所となった。川は静かに流れ、あの惨禍を見証している。`,`1937–1938年 · 歴史資料写真`,
    `銃剣の下`,`日兵が銃剣で無抵抗の中国民衆を殺害している。こうした光景は当時「戦果」として撮影されたが、今や否定できない罪の証拠となっている。`,
    `「馬への生贄」の証拠`,`殺害された犠牲者の頭部。生存証言者の張春山と朱成福は、日軍が「馬に供える」ため人の首を切り、馬の墓の前に投げ捨て「地面は血で満ちた」と証言した。この写真は口述と互いに裏付け合っている。`,`1937年 · 歴史資料写真 · 記念館が収集した証言関連映像`,
    `暴行の現場`,`数人の日兵が一人の中国民衆を取り囲み暴行を加えている。その瞬間のもがきと叫びはすでに時の中に消え、この写真だけが彼らに代って語りかける。`,
    `映像出典：歴史資料写真 · 百度百科収録 · 搜狐報道「南京大虐殺の証言者が日軍の『馬への生贄』暴行を告発」（2017.12.09） · 一部映像の著作権は原権利者に属し、非商業的な追悼・教育目的のみに使用 · 苦難に向き合い、歴史を銘記し、平和を大切にする`,
    `銘記と継承`,`1995年に建設され、当初三千名の犠牲者の名前が刻まれ、三十万人の同胞を象徴した。三十余年にわたる追加刻銘により、名前は一万個余りに増えた。2017年からは毎年公祭日にボランティアが一画ずつ描き直している。`,
    `人`,`歴史記憶の継承者`,`五回の認証が完了し、生存者の子孫が語り継ぐバトンを受け取った。`,`毎年この日の十時に公祭式が行われ、防空警報が鳴り、国民全体が一分間の黙祷を捧げる。`,`国と地域`,`多言語誌『日本侵華南京大虐殺研究』は五十か国以上の国と地域で発行されている。`,
    `「歴史を銘記するのは憎しみを続けるためではなく、教訓を学び、かち得た平和を守るためだ。」`,`― 記念館館長 周峰`,`「過去の苦難を忘れることは、未来の災いを招くかもしれない。」`,`― 中国判事 梅汝璈`,
    `国の名において · 同胞を悼む`,`犠牲者に黙祷を`,`この六週間で、十二秒ごとに一つの命が失われた。`,`しばらく足を止め、三十万人以上の犠牲者に頭を下げて黙祷してください。`,`蝋燭を灯す · 一分間の黙祷`,`防空警報が鳴ったら、どこにいて何をしていても、一分間立ち止まってください。`,
    `黙 祷`,`南京大虐殺の犠牲者に哀悼を捧げる`,`黙祷を終える`,
    `歴史を銘記し · 平和を大切にし · 自強する`,`資料出典`,`侵華日軍南京大虐殺遇難同胞紀念館 公式サイト`,`求是網 · 犠牲者数は改竄できない`,`中央党史和文献研究院 · 動かぬ鉄案`,`南京大虐殺档案 · 世界の記憶`,
    `本サイトは非営利の歴史教育・追悼ページです。史料はすべて公開された権威ある出典によるもので、歴史を銘記し平和を大切にすることを目的としています。`,`南京大虐殺死難者国家公祭日 · 12月13日`
  ];

  // 建立 原文 -> {tw,en,ja} 映射
  const MAP = {};
  const norm = (s) => s.trim().replace(/\u00a0/g, '&nbsp;').replace(/\s+/g, ' ');
  for (let i = 0; i < ZH.length; i++) {
    MAP[norm(ZH[i])] = { 'zh-TW': TW[i], 'en': EN[i], 'ja': JA[i] };
  }

  const LANGS = ['zh-CN', 'zh-TW', 'en', 'ja'];
  const DICT = { 'zh-CN': MAP, 'zh-TW': {}, 'en': {}, 'ja': {} };
  for (const k in MAP) {
    DICT['zh-TW'][k] = MAP[k]['zh-TW'];
    DICT['en'][k] = MAP[k]['en'];
    DICT['ja'][k] = MAP[k]['ja'];
  }

  // 收集需要翻译的文本节点（记录原文），排除动态/数字区域
  const entries = [];
  function collect(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      const raw = node.nodeValue;
      const key = norm(raw);
      if (!key) continue;
      const parent = node.parentElement;
      if (!parent) continue;
      // 跳过：数字滚动、倒计时、名单墙姓名、脚本/样式
      if (parent.closest('[data-count]') || parent.closest('#silenceCountdown') ||
          parent.closest('#wallOfNames') || parent.closest('script,style')) continue;
      if (!MAP[key]) continue;
      entries.push({ node: node, original: raw, key: key });
    }
  }
  collect(document.body);

  // 标题与 meta description
  const origTitle = document.title;
  const descMeta = document.querySelector('meta[name="description"]');
  const origDesc = descMeta ? descMeta.getAttribute('content') : '';

  function setText(lang) {
    const dict = DICT[lang] || DICT['zh-CN'];
    entries.forEach(function (e) {
      if (lang === 'zh-CN') { e.node.nodeValue = e.original; return; }
      const t = dict[e.key];
      if (t !== undefined) e.node.nodeValue = t.replace(/&nbsp;/g, '\u00a0');
    });
    document.documentElement.lang = lang;
    document.title = (lang === 'zh-CN') ? origTitle : (DICT[lang][norm(origTitle)] || origTitle);
    if (descMeta) {
      descMeta.setAttribute('content', (lang === 'zh-CN') ? origDesc : (DICT[lang][norm(origDesc)] || origDesc));
    }
    document.querySelectorAll('.lang-select option').forEach(function (o) {
      o.selected = (o.value === lang);
    });
    try { localStorage.setItem('nm-lang', lang); } catch (e) {}
  }

  // 初始化语言：默认英文。首次访问或旧版本未迁移时强制英文，之后尊重用户已保存的选择。
  let saved = 'en';
  try {
    const migrated = localStorage.getItem('nm-lang-en-default');
    saved = localStorage.getItem('nm-lang') || 'en';
    if (!migrated) {
      saved = 'en';
      localStorage.setItem('nm-lang-en-default', '1');
    }
  } catch (e) {}
  if (LANGS.indexOf(saved) === -1) saved = 'en';

  const select = document.getElementById('langSelect');
  if (select) {
    select.value = saved;
    select.addEventListener('change', function () { setText(select.value); });
  }
  setText(saved);
})();

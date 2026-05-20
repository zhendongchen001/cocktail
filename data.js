// ============================================================
// BarMate 数据层 — 30款配方 + 库存CRUD + 可制作性分析
// ============================================================

// ---------- 30款鸡尾酒 ----------
const COCKTAILS = [
  {id:1,name:"莫吉托",nameEn:"Mojito",category:"清爽型",glass:"海波杯",difficulty:2,
   ingredients:[
     {type:"spirit",name:"白朗姆酒",amount:45,unit:"ml",key:"white_rum"},
     {type:"mixer",name:"青柠汁",amount:20,unit:"ml",key:"lime_juice"},
     {type:"other",name:"白糖",amount:2,unit:"茶匙",key:"sugar"},
     {type:"other",name:"薄荷叶",amount:6,unit:"片",key:"mint"},
     {type:"mixer",name:"苏打水",amount:60,unit:"ml",key:"soda_water"}],
   steps:["将薄荷叶和白糖放入杯中，轻轻碾压释放薄荷香气","加入青柠汁","倒入白朗姆酒","加满碎冰，搅拌混匀","补满苏打水，用薄荷枝和青柠角装饰"],
   tags:["清爽","古巴","薄荷","夏季"],isClassic:true},

  {id:2,name:"玛格丽特",nameEn:"Margarita",category:"经典酸酒",glass:"玛格丽特杯",difficulty:3,
   ingredients:[
     {type:"spirit",name:"龙舌兰酒",amount:45,unit:"ml",key:"tequila"},
     {type:"liqueur",name:"君度橙酒",amount:20,unit:"ml",key:"cointreau"},
     {type:"mixer",name:"青柠汁",amount:15,unit:"ml",key:"lime_juice"},
     {type:"other",name:"盐",amount:null,unit:"适量",key:"salt"}],
   steps:["用青柠角润湿杯口边缘，蘸盐制成盐边","在摇酒壶中加入冰块","倒入龙舌兰酒、君度橙酒、青柠汁","充分摇匀（约15秒）","滤入准备好的玛格丽特杯中"],
   tags:["龙舌兰","酸酒","盐边","经典"],isClassic:true},

  {id:3,name:"古典鸡尾酒",nameEn:"Old Fashioned",category:"经典烈酒",glass:"古典杯",difficulty:2,
   ingredients:[
     {type:"spirit",name:"波本威士忌",amount:60,unit:"ml",key:"bourbon"},
     {type:"other",name:"方糖",amount:1,unit:"块",key:"sugar_cube"},
     {type:"bitters",name:"安格斯图拉苦精",amount:3,unit:"滴",key:"angostura_bitters"},
     {type:"other",name:"橙皮",amount:1,unit:"片",key:"orange_peel"}],
   steps:["将方糖放入古典杯，滴入安格斯图拉苦精","用捣棒轻轻将方糖碾碎","加入大冰块","倒入波本威士忌，轻轻搅拌约30秒","挤橙皮油在酒面，用橙皮卷和樱桃装饰"],
   tags:["威士忌","古典","简约","男士"],isClassic:true},

  {id:4,name:"干马天尼",nameEn:"Dry Martini",category:"经典烈酒",glass:"马天尼杯",difficulty:3,
   ingredients:[
     {type:"spirit",name:"金酒",amount:60,unit:"ml",key:"gin"},
     {type:"fortified",name:"干味美思",amount:10,unit:"ml",key:"dry_vermouth"},
     {type:"bitters",name:"安格斯图拉苦精",amount:1,unit:"滴",key:"angostura_bitters"}],
   steps:["在调酒杯中加满冰块","倒入金酒和干味美思","搅拌30秒至充分冷却","滤入冷藏过的马天尼杯","挤柠檬皮油，用橄榄装饰"],
   tags:["金酒","干型","007","极简"],isClassic:true},

  {id:5,name:"尼格罗尼",nameEn:"Negroni",category:"经典烈酒",glass:"古典杯",difficulty:2,
   ingredients:[
     {type:"spirit",name:"金酒",amount:30,unit:"ml",key:"gin"},
     {type:"liqueur",name:"金巴利",amount:30,unit:"ml",key:"campari"},
     {type:"fortified",name:"甜味美思",amount:30,unit:"ml",key:"sweet_vermouth"},
     {type:"other",name:"橙皮",amount:1,unit:"片",key:"orange_peel"}],
   steps:["在古典杯中加入大冰块","依次倒入金酒、金巴利、甜味美思","轻轻搅拌混合","挤橙皮油后放入橙皮卷装饰"],
   tags:["意大利","橙味","苦甜","经典"],isClassic:true},

  {id:6,name:"曼哈顿",nameEn:"Manhattan",category:"经典烈酒",glass:"马天尼杯",difficulty:3,
   ingredients:[
     {type:"spirit",name:"黑麦威士忌",amount:60,unit:"ml",key:"rye_whiskey"},
     {type:"fortified",name:"甜味美思",amount:30,unit:"ml",key:"sweet_vermouth"},
     {type:"bitters",name:"安格斯图拉苦精",amount:3,unit:"滴",key:"angostura_bitters"}],
   steps:["在调酒杯中加满冰块","倒入黑麦威士忌、甜味美思、苦精","搅拌30秒充分冷却","滤入冷藏过的马天尼杯","用樱桃装饰"],
   tags:["威士忌","优雅","经典","纽约"],isClassic:true},

  {id:7,name:"得其利",nameEn:"Daiquiri",category:"经典酸酒",glass:"马天尼杯",difficulty:2,
   ingredients:[
     {type:"spirit",name:"白朗姆酒",amount:60,unit:"ml",key:"white_rum"},
     {type:"mixer",name:"青柠汁",amount:20,unit:"ml",key:"lime_juice"},
     {type:"other",name:"白糖",amount:2,unit:"茶匙",key:"sugar"}],
   steps:["在摇酒壶中加入冰块","倒入白朗姆酒、青柠汁、白糖","充分摇匀（约15秒）","滤入冷藏过的马天尼杯"],
   tags:["朗姆酒","酸酒","古巴","清爽"],isClassic:true},

  {id:8,name:"威士忌酸",nameEn:"Whiskey Sour",category:"经典酸酒",glass:"古典杯",difficulty:2,
   ingredients:[
     {type:"spirit",name:"波本威士忌",amount:60,unit:"ml",key:"bourbon"},
     {type:"mixer",name:"柠檬汁",amount:30,unit:"ml",key:"lemon_juice"},
     {type:"other",name:"白糖",amount:2,unit:"茶匙",key:"sugar"},
     {type:"other",name:"蛋清",amount:1,unit:"个",key:"egg_white"}],
   steps:["干摇（不加冰）蛋清、柠檬汁、白糖至起泡","加入冰块和波本威士忌","再次充分摇匀","滤入装有冰块的古典杯","用橙角和樱桃装饰"],
   tags:["威士忌","酸酒","蛋清","经典"],isClassic:true},

  {id:9,name:"浓缩咖啡马天尼",nameEn:"Espresso Martini",category:"餐后酒",glass:"马天尼杯",difficulty:3,
   ingredients:[
     {type:"spirit",name:"伏特加",amount:45,unit:"ml",key:"vodka"},
     {type:"liqueur",name:"卡鲁瓦咖啡利口酒",amount:20,unit:"ml",key:"kahlua"},
     {type:"mixer",name:"浓缩咖啡",amount:30,unit:"ml",key:"coffee"},
     {type:"other",name:"白糖",amount:1,unit:"茶匙",key:"sugar"}],
   steps:["提前煮好浓缩咖啡并冷却","在摇酒壶中加满冰块","倒入伏特加、卡鲁瓦、浓缩咖啡、白糖","用力摇匀（约15秒）","滤入冷藏过的马天尼杯，浮起一层泡沫","在泡沫上放3颗咖啡豆装饰"],
   tags:["咖啡","餐后","提神","现代经典"],isClassic:true},

  {id:10,name:"椰林飘香",nameEn:"Pina Colada",category:"热带风味",glass:"飓风杯",difficulty:2,
   ingredients:[
     {type:"spirit",name:"白朗姆酒",amount:45,unit:"ml",key:"white_rum"},
     {type:"mixer",name:"菠萝汁",amount:60,unit:"ml",key:"pineapple_juice"},
     {type:"mixer",name:"椰奶",amount:60,unit:"ml",key:"coconut_milk"}],
   steps:["在摇酒壶中加满冰块","倒入白朗姆酒、菠萝汁、椰奶","充分摇匀至起泡","倒入飓风杯","用菠萝角、樱桃和小雨伞装饰"],
   tags:["热带","椰奶","菠萝","甜"],isClassic:true},

  {id:11,name:"边车",nameEn:"Sidecar",category:"经典酸酒",glass:"马天尼杯",difficulty:3,
   ingredients:[
     {type:"spirit",name:"干邑白兰地",amount:45,unit:"ml",key:"cognac"},
     {type:"liqueur",name:"君度橙酒",amount:20,unit:"ml",key:"cointreau"},
     {type:"mixer",name:"柠檬汁",amount:15,unit:"ml",key:"lemon_juice"}],
   steps:["用柠檬角润湿杯口，蘸糖制成糖边","在摇酒壶中加满冰块","倒入白兰地、君度、柠檬汁","摇匀后滤入准备好的杯","柠檬皮卷装饰"],
   tags:["白兰地","酸酒","法式","经典"],isClassic:false},

  {id:12,name:"法国75",nameEn:"French 75",category:"起泡型",glass:"flute杯",difficulty:2,
   ingredients:[
     {type:"spirit",name:"金酒",amount:30,unit:"ml",key:"gin"},
     {type:"mixer",name:"柠檬汁",amount:15,unit:"ml",key:"lemon_juice"},
     {type:"other",name:"白糖",amount:1,unit:"茶匙",key:"sugar"},
     {type:"wine",name:"香槟",amount:60,unit:"ml",key:"champagne"}],
   steps:["在摇酒壶中加冰块","加入金酒、柠檬汁、白糖","摇匀后滤入 flute 杯","补满冰镇香槟","轻轻搅拌，柠檬皮卷装饰"],
   tags:["起泡","优雅","法式","香槟"],isClassic:false},

  {id:13,name:"莫斯科骡子",nameEn:"Moscow Mule",category:"清爽型",glass:"铜杯",difficulty:1,
   ingredients:[
     {type:"spirit",name:"伏特加",amount:45,unit:"ml",key:"vodka"},
     {type:"mixer",name:"青柠汁",amount:15,unit:"ml",key:"lime_juice"},
     {type:"mixer",name:"姜汁啤酒",amount:90,unit:"ml",key:"ginger_beer"}],
   steps:["在铜杯中加满冰块","倒入伏特加和青柠汁","补满姜汁啤酒","轻轻搅拌","青柠角和薄荷枝装饰"],
   tags:["伏特加","姜汁","铜杯","清爽"],isClassic:false},

  {id:14,name:"血腥玛丽",nameEn:"Bloody Mary",category:"开胃酒",glass:"海波杯",difficulty:2,
   ingredients:[
     {type:"spirit",name:"伏特加",amount:45,unit:"ml",key:"vodka"},
     {type:"mixer",name:"番茄汁",amount:120,unit:"ml",key:"tomato_juice"},
     {type:"mixer",name:"柠檬汁",amount:10,unit:"ml",key:"lemon_juice"},
     {type:"other",name:"伍斯特酱",amount:3,unit:"滴",key:"worcestershire"},
     {type:"other",name:"辣椒酱",amount:2,unit:"滴",key:"tabasco"},
     {type:"other",name:"盐",amount:null,unit:"少许",key:"salt"},
     {type:"other",name:"黑胡椒",amount:null,unit:"少许",key:"pepper"}],
   steps:["在海波杯中加入冰块","倒入伏特加、番茄汁、柠檬汁","加入伍斯特酱、辣椒酱、盐、黑胡椒","搅拌混合均匀","芹菜杆和青柠角装饰"],
   tags:["伏特加","番茄汁","早午餐","香料"],isClassic:false},

  {id:15,name:"汤姆柯林斯",nameEn:"Tom Collins",category:"清爽型",glass:"海波杯",difficulty:1,
   ingredients:[
     {type:"spirit",name:"金酒",amount:45,unit:"ml",key:"gin"},
     {type:"mixer",name:"柠檬汁",amount:30,unit:"ml",key:"lemon_juice"},
     {type:"other",name:"白糖",amount:1,unit:"茶匙",key:"sugar"},
     {type:"mixer",name:"苏打水",amount:60,unit:"ml",key:"soda_water"}],
   steps:["在摇酒壶中加冰块","加入金酒、柠檬汁、白糖","摇匀后滤入加冰海波杯","补满苏打水","柠檬角和樱桃装饰"],
   tags:["金酒","柠檬","苏打","清凉"],isClassic:false},

  {id:16,name:"大都会",nameEn:"Cosmopolitan",category:"经典酸酒",glass:"马天尼杯",difficulty:2,
   ingredients:[
     {type:"spirit",name:"伏特加",amount:40,unit:"ml",key:"vodka"},
     {type:"liqueur",name:"君度橙酒",amount:15,unit:"ml",key:"cointreau"},
     {type:"mixer",name:"蔓越莓汁",amount:30,unit:"ml",key:"cranberry_juice"},
     {type:"mixer",name:"青柠汁",amount:10,unit:"ml",key:"lime_juice"}],
   steps:["在摇酒壶中加满冰块","倒入伏特加、君度、蔓越莓汁、青柠汁","充分摇匀","滤入冷藏过的马天尼杯","柠檬皮卷装饰"],
   tags:["粉色","伏特加","酸甜","时尚"],isClassic:false},

  {id:17,name:"白俄罗斯",nameEn:"White Russian",category:"餐后酒",glass:"古典杯",difficulty:1,
   ingredients:[
     {type:"spirit",name:"伏特加",amount:45,unit:"ml",key:"vodka"},
     {type:"liqueur",name:"卡鲁瓦咖啡利口酒",amount:20,unit:"ml",key:"kahlua"},
     {type:"mixer",name:"鲜奶油",amount:30,unit:"ml",key:"heavy_cream"}],
   steps:["在古典杯中加入冰块","倒入伏特加和卡鲁瓦","轻轻搅拌","沿勺背缓慢倒入鲜奶油，使其浮在表面"],
   tags:["奶油","咖啡","甜","餐后"],isClassic:false},

  {id:18,name:"长岛冰茶",nameEn:"Long Island Iced Tea",category:"经典烈酒",glass:"海波杯",difficulty:2,
   ingredients:[
     {type:"spirit",name:"伏特加",amount:15,unit:"ml",key:"vodka"},
     {type:"spirit",name:"金酒",amount:15,unit:"ml",key:"gin"},
     {type:"spirit",name:"白朗姆酒",amount:15,unit:"ml",key:"white_rum"},
     {type:"spirit",name:"龙舌兰酒",amount:15,unit:"ml",key:"tequila"},
     {type:"liqueur",name:"君度橙酒",amount:15,unit:"ml",key:"cointreau"},
     {type:"mixer",name:"柠檬汁",amount:20,unit:"ml",key:"lemon_juice"},
     {type:"other",name:"白糖",amount:1,unit:"茶匙",key:"sugar"},
     {type:"mixer",name:"可乐",amount:30,unit:"ml",key:"cola"}],
   steps:["在海波杯中加入冰块","依次倒入伏特加、金酒、白朗姆、龙舌兰、君度","加入柠檬汁和白糖","补满可乐至杯口","轻轻搅拌，柠檬角装饰"],
   tags:["烈酒混合","可乐","强力","经典"],isClassic:false},

  {id:19,name:"阿佩罗橙光",nameEn:"Aperol Spritz",category:"开胃酒",glass:"葡萄酒杯",difficulty:1,
   ingredients:[
     {type:"liqueur",name:"阿佩罗",amount:60,unit:"ml",key:"aperol"},
     {type:"wine",name:"普罗塞克起泡酒",amount:90,unit:"ml",key:"prosecco"},
     {type:"mixer",name:"苏打水",amount:30,unit:"ml",key:"soda_water"},
     {type:"other",name:"橙角",amount:1,unit:"个",key:"orange_wedge"}],
   steps:["在葡萄酒杯中加入冰块","倒入阿佩罗","加入普罗塞克起泡酒","补满苏打水","轻轻搅拌，橙角装饰"],
   tags:["意大利","开胃","橙味","清爽"],isClassic:false},

  {id:20,name:"帕洛玛",nameEn:"Paloma",category:"清爽型",glass:"海波杯",difficulty:1,
   ingredients:[
     {type:"spirit",name:"龙舌兰酒",amount:45,unit:"ml",key:"tequila"},
     {type:"mixer",name:"西柚汽水",amount:90,unit:"ml",key:"grapefruit_soda"},
     {type:"mixer",name:"青柠汁",amount:10,unit:"ml",key:"lime_juice"},
     {type:"other",name:"盐",amount:null,unit:"适量",key:"salt"}],
   steps:["用青柠角润湿杯口边缘，蘸盐制成盐边","在海波杯中加入冰块","倒入龙舌兰酒和青柠汁","补满西柚汽水","轻轻搅拌"],
   tags:["龙舌兰","西柚","墨西哥","清爽"],isClassic:false},

  {id:21,name:"凯匹林纳",nameEn:"Caipirinha",category:"经典酸酒",glass:"古典杯",difficulty:1,
   ingredients:[
     {type:"spirit",name:"卡莎萨酒",amount:60,unit:"ml",key:"cachaca"},
     {type:"other",name:"青柠",amount:1,unit:"个",key:"lime"},
     {type:"other",name:"白糖",amount:2,unit:"茶匙",key:"sugar"}],
   steps:["将青柠切成角，放入古典杯","加入白糖","用捣棒轻捣青柠释放汁水","加满碎冰","倒入卡莎萨酒，搅拌混匀"],
   tags:["巴西","青柠","甘蔗酒","清爽"],isClassic:false},

  {id:22,name:"萨泽拉克",nameEn:"Sazerac",category:"经典烈酒",glass:"古典杯",difficulty:4,
   ingredients:[
     {type:"spirit",name:"黑麦威士忌",amount:60,unit:"ml",key:"rye_whiskey"},
     {type:"bitters",name:"佩乔苦精",amount:3,unit:"滴",key:"peychaud_bitters"},
     {type:"other",name:"方糖",amount:1,unit:"块",key:"sugar_cube"},
     {type:"other",name:"苦艾酒",amount:null,unit:"少许",key:"absinthe"}],
   steps:["在古典杯中加少许苦艾酒，旋转浸润杯壁后倒掉多余","在另一个杯中用少量水融化方糖","加入黑麦威士忌和佩乔苦精","加入冰块搅拌至冷却","滤入已处理好的古典杯","挤柠檬皮油装饰"],
   tags:["威士忌","新奥尔良","古典","苦艾"],isClassic:false},

  {id:23,name:"飞行",nameEn:"Aviation",category:"经典酸酒",glass:"马天尼杯",difficulty:3,
   ingredients:[
     {type:"spirit",name:"金酒",amount:45,unit:"ml",key:"gin"},
     {type:"mixer",name:"柠檬汁",amount:15,unit:"ml",key:"lemon_juice"},
     {type:"liqueur",name:"路萨朵樱桃利口酒",amount:10,unit:"ml",key:"maraschino"},
     {type:"liqueur",name:"紫罗兰利口酒",amount:10,unit:"ml",key:"creme_de_violette"}],
   steps:["在摇酒壶中加满冰块","倒入金酒、柠檬汁、樱桃利口酒、紫罗兰利口酒","充分摇匀","滤入冷藏过的马天尼杯","用樱桃装饰"],
   tags:["紫色","花香","金酒","优雅"],isClassic:false},

  {id:24,name:"临别一语",nameEn:"Last Word",category:"经典酸酒",glass:"马天尼杯",difficulty:3,
   ingredients:[
     {type:"spirit",name:"金酒",amount:22.5,unit:"ml",key:"gin"},
     {type:"liqueur",name:"绿查特酒",amount:22.5,unit:"ml",key:"green_chartreuse"},
     {type:"liqueur",name:"路萨朵樱桃利口酒",amount:22.5,unit:"ml",key:"maraschino"},
     {type:"mixer",name:"青柠汁",amount:22.5,unit:"ml",key:"lime_juice"}],
   steps:["在摇酒壶中加满冰块","等比例倒入金酒、绿查特、樱桃利口酒、青柠汁","充分摇匀","滤入冷藏过的马天尼杯","樱桃装饰"],
   tags:["草药","等比例","经典复兴","绿色"],isClassic:false},

  {id:25,name:"盘尼西林",nameEn:"Penicillin",category:"现代经典",glass:"古典杯",difficulty:3,
   ingredients:[
     {type:"spirit",name:"混合威士忌",amount:60,unit:"ml",key:"scotch"},
     {type:"spirit",name:"艾雷岛威士忌",amount:7.5,unit:"ml",key:"islay_scotch"},
     {type:"mixer",name:"柠檬汁",amount:22.5,unit:"ml",key:"lemon_juice"},
     {type:"mixer",name:"蜂蜜糖浆",amount:15,unit:"ml",key:"honey_syrup"},
     {type:"mixer",name:"姜糖浆",amount:15,unit:"ml",key:"ginger_syrup"}],
   steps:["在摇酒壶中加冰块（除艾雷岛威士忌外）","加入混合威士忌、柠檬汁、蜂蜜糖浆、姜糖浆","充分摇匀","滤入装有冰块的古典杯","淋上艾雷岛威士忌使其漂浮在表面","姜糖装饰"],
   tags:["威士忌","烟熏","姜味","现代"],isClassic:false},

  {id:26,name:"林荫大道",nameEn:"Boulevardier",category:"经典烈酒",glass:"古典杯",difficulty:2,
   ingredients:[
     {type:"spirit",name:"波本威士忌",amount:30,unit:"ml",key:"bourbon"},
     {type:"liqueur",name:"金巴利",amount:30,unit:"ml",key:"campari"},
     {type:"fortified",name:"甜味美思",amount:30,unit:"ml",key:"sweet_vermouth"}],
   steps:["在调酒杯中加满冰块","倒入波本威士忌、金巴利、甜味美思","搅拌冷却","滤入加冰古典杯","橙皮卷装饰"],
   tags:["威士忌","苦甜","法式","厚重"],isClassic:false},

  {id:27,name:"新加坡司令",nameEn:"Singapore Sling",category:"热带风味",glass:"飓风杯",difficulty:3,
   ingredients:[
     {type:"spirit",name:"金酒",amount:30,unit:"ml",key:"gin"},
     {type:"liqueur",name:"路萨朵樱桃利口酒",amount:15,unit:"ml",key:"maraschino"},
     {type:"liqueur",name:"君度橙酒",amount:7.5,unit:"ml",key:"cointreau"},
     {type:"other",name:"当酒",amount:7.5,unit:"ml",key:"benedictine"},
     {type:"mixer",name:"菠萝汁",amount:60,unit:"ml",key:"pineapple_juice"},
     {type:"mixer",name:"青柠汁",amount:15,unit:"ml",key:"lime_juice"},
     {type:"mixer",name:"石榴糖浆",amount:10,unit:"ml",key:"grenadine"},
     {type:"bitters",name:"安格斯图拉苦精",amount:2,unit:"滴",key:"angostura_bitters"}],
   steps:["在摇酒壶中加满冰块","倒入金酒、樱桃利口酒、君度、当酒","加入菠萝汁、青柠汁、石榴糖浆、苦精","充分摇匀","滤入加冰飓风杯","菠萝角、樱桃、小雨伞装饰"],
   tags:["热带","粉色","水果","新加坡"],isClassic:false},

  {id:28,name:"蚱蜢",nameEn:"Grasshopper",category:"餐后酒",glass:"马天尼杯",difficulty:1,
   ingredients:[
     {type:"liqueur",name:"绿薄荷利口酒",amount:30,unit:"ml",key:"creme_de_menthe"},
     {type:"liqueur",name:"白可可利口酒",amount:30,unit:"ml",key:"white_creme_de_cacao"},
     {type:"mixer",name:"鲜奶油",amount:30,unit:"ml",key:"heavy_cream"}],
   steps:["在摇酒壶中加满冰块","倒入绿薄荷利口酒、白可可利口酒、鲜奶油","充分摇匀","滤入冷藏过的马天尼杯","薄荷叶装饰"],
   tags:["薄荷","巧克力","甜","绿色"],isClassic:false},

  {id:29,name:"迈泰",nameEn:"Mai Tai",category:"热带风味",glass:"古典杯",difficulty:3,
   ingredients:[
     {type:"spirit",name:"白朗姆酒",amount:30,unit:"ml",key:"white_rum"},
     {type:"spirit",name:"黑朗姆酒",amount:30,unit:"ml",key:"dark_rum"},
     {type:"liqueur",name:"君度橙酒",amount:15,unit:"ml",key:"cointreau"},
     {type:"mixer",name:"青柠汁",amount:22.5,unit:"ml",key:"lime_juice"},
     {type:"mixer",name:"杏仁糖浆",amount:15,unit:"ml",key:"orgeat_syrup"}],
   steps:["在摇酒壶中加满碎冰","倒入白朗姆、黑朗姆、君度、青柠汁、杏仁糖浆","摇匀至壶身起霜","连冰倒入古典杯","薄荷枝、菠萝角、樱桃装饰"],
   tags:["热带","朗姆","水果","波利尼西亚"],isClassic:false},

  {id:30,name:"金士力",nameEn:"Gimlet",category:"经典酸酒",glass:"马天尼杯",difficulty:2,
   ingredients:[
     {type:"spirit",name:"金酒",amount:60,unit:"ml",key:"gin"},
     {type:"mixer",name:"青柠汁",amount:20,unit:"ml",key:"lime_juice"},
     {type:"other",name:"白糖",amount:1,unit:"茶匙",key:"sugar"}],
   steps:["在摇酒壶中加冰块","加入金酒、青柠汁、白糖","充分摇匀","滤入冷藏过的马天尼杯","青柠角装饰"],
   tags:["金酒","青柠","极简","海军"],isClassic:false},
];

// 辅料品类定义
const MIXER_CATEGORIES = [
  {key:"lemon_juice",name:"柠檬汁",unit:"ml",defaultVol:200},
  {key:"lime_juice",name:"青柠汁",unit:"ml",defaultVol:200},
  {key:"orange_juice",name:"橙汁",unit:"ml",defaultVol:1000},
  {key:"cranberry_juice",name:"蔓越莓汁",unit:"ml",defaultVol:1000},
  {key:"pineapple_juice",name:"菠萝汁",unit:"ml",defaultVol:1000},
  {key:"tomato_juice",name:"番茄汁",unit:"ml",defaultVol:1000},
  {key:"grapefruit_soda",name:"西柚汽水",unit:"ml",defaultVol:330},
  {key:"soda_water",name:"苏打水",unit:"ml",defaultVol:330},
  {key:"tonic_water",name:"汤力水",unit:"ml",defaultVol:330},
  {key:"ginger_beer",name:"姜汁啤酒",unit:"ml",defaultVol:330},
  {key:"cola",name:"可乐",unit:"ml",defaultVol:330},
  {key:"simple_syrup",name:"糖浆",unit:"ml",defaultVol:500},
  {key:"grenadine",name:"石榴糖浆",unit:"ml",defaultVol:500},
  {key:"orgeat_syrup",name:"杏仁糖浆",unit:"ml",defaultVol:500},
  {key:"honey_syrup",name:"蜂蜜糖浆",unit:"ml",defaultVol:300},
  {key:"ginger_syrup",name:"姜糖浆",unit:"ml",defaultVol:300},
  {key:"angostura_bitters",name:"苦精",unit:"ml",defaultVol:100},
  {key:"coconut_milk",name:"椰奶",unit:"ml",defaultVol:400},
  {key:"heavy_cream",name:"鲜奶油",unit:"ml",defaultVol:250},
  {key:"coffee",name:"浓缩咖啡",unit:"ml",defaultVol:100},
];

const MIXER_GROUPS = [
  {label:"🧃 果汁类",keys:["lemon_juice","lime_juice","orange_juice","cranberry_juice","pineapple_juice","tomato_juice"]},
  {label:"💧 汽水类",keys:["soda_water","tonic_water","ginger_beer","cola","grapefruit_soda"]},
  {label:"🍯 糖浆类",keys:["simple_syrup","grenadine","orgeat_syrup","honey_syrup","ginger_syrup"]},
  {label:"🧪 其他",keys:["angostura_bitters","coconut_milk","heavy_cream","coffee"]},
];

// ---------- 名称匹配 ----------
function matchName(invName, recipeName) {
  const a=invName.replace(/\s/g,"").toLowerCase(), b=recipeName.replace(/\s/g,"").toLowerCase();
  return a.includes(b)||b.includes(a)||a===b;
}

const PANTRY = ["白糖","方糖","盐","黑胡椒","薄荷叶","冰块","蛋清","橙皮","柠檬皮","青柠","伍斯特酱","辣椒酱","薄荷枝","樱桃","橄榄","橙角","芹菜杆","小雨伞"];
function isPantry(n){return PANTRY.some(p=>n.includes(p))}
function needsTrack(ing){return["spirit","liqueur","fortified","wine","bitters","mixer"].includes(ing.type)&&!isPantry(ing.name)}

// ---------- 库存 ----------
let inventory=[];

function loadInv(){try{const d=localStorage.getItem("bar_inventory");inventory=d?JSON.parse(d):[]}catch{inventory=[]}}
function saveInv(){localStorage.setItem("bar_inventory",JSON.stringify(inventory))}
loadInv();

function getSpirits(){return inventory.filter(i=>i.type!=="mixer")}
function getMixers(){return inventory.filter(i=>i.type==="mixer")}

function addItem(name,category,type="spirit",totalMl,currentMl){
  inventory.push({id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),name,category,type,totalMl,currentMl:currentMl??totalMl,addedDate:new Date().toISOString()});
  saveInv();
}

function updateItem(id,updates){const idx=inventory.findIndex(i=>i.id===id);if(idx<0)return;Object.assign(inventory[idx],updates);saveInv()}
function deleteItem(id){inventory=inventory.filter(i=>i.id!==id);saveInv()}

function addMixer(name){
  const ex=inventory.find(i=>i.name===name&&i.type==="mixer");
  if(ex){updateItem(ex.id,{currentMl:ex.totalMl});return}
  const cat=MIXER_CATEGORIES.find(m=>m.name===name);
  if(cat)addItem(name,name,"mixer",cat.defaultVol);
}

function useMixer(name){
  const ex=inventory.find(i=>i.name===name&&i.type==="mixer");
  if(!ex||ex.currentMl<=0)return;
  updateItem(ex.id,{currentMl:Math.max(0,ex.currentMl-30)});
}

// ---------- 可制作性分析 ----------
function getMixResults(cocktails){
  return cocktails.map(c=>{
    const ings=c.ingredients.filter(needsTrack);
    if(!ings.length)return{cocktail:c,canMake:false,maxServings:0,missing:[],insufficient:[]};
    let missing=[],insufficient=[],maxS=Infinity;
    for(const ing of ings){
      const matched=inventory.filter(i=>i.currentMl>0&&matchName(i.name,ing.name));
      if(!matched.length){missing.push(ing);maxS=0;continue}
      const total=matched.reduce((s,i)=>s+i.currentMl,0);
      if(!ing.amount||ing.amount<=0)continue;
      const s=Math.floor(total/ing.amount);
      if(s<1){insufficient.push({ingredient:ing,has:total,need:ing.amount});maxS=0}else maxS=Math.min(maxS,s);
    }
    return{cocktail:c,canMake:missing.length===0&&insufficient.length===0,maxServings:maxS===Infinity?0:maxS,missing,insufficient};
  });
}

// ---------- 扣除库存 ----------
function deductIngredients(ings){
  for(const ing of ings){
    if(!needsTrack(ing)||!ing.amount||ing.amount<=0)continue;
    let ids=inventory.filter(i=>i.currentMl>0&&matchName(i.name,ing.name)).sort((a,b)=>a.addedDate.localeCompare(b.addedDate));
    let remain=ing.amount;
    for(const item of ids){
      if(remain<=0)break;
      const d=Math.min(item.currentMl,remain);
      item.currentMl-=d;remain-=d;
    }
  }
  saveInv();
}

// ---------- 酒单 ----------
let signatureMenus=[];
function loadMenus(){try{signatureMenus=JSON.parse(localStorage.getItem("bar_menus")||"[]")}catch{signatureMenus=[]}}
function saveMenus(){localStorage.setItem("bar_menus",JSON.stringify(signatureMenus))}
loadMenus();

function saveMenu(menu){
  const idx=signatureMenus.findIndex(m=>m.id===menu.id);
  if(idx>=0){Object.assign(signatureMenus[idx],menu,signatureMenus[idx].id?{}:{id:Date.now().toString(36)})}
  else{menu.id=Date.now().toString(36);signatureMenus.unshift(menu)}
  menu.updatedDate=new Date().toISOString();if(!menu.createdDate)menu.createdDate=menu.updatedDate;
  saveMenus();
}
function deleteMenu(id){signatureMenus=signatureMenus.filter(m=>m.id!==id);saveMenus()}

// ---------- 抽卡记录 ----------
let drawHistory=[];
function loadDraws(){try{drawHistory=JSON.parse(localStorage.getItem("bar_draws")||"[]")}catch{drawHistory=[]}}
function saveDraws(){localStorage.setItem("bar_draws",JSON.stringify(drawHistory))}
loadDraws();

function recordDraw(cocktail){
  drawHistory.unshift({id:Date.now().toString(36),cocktailId:cocktail.id,cocktailName:cocktail.name,date:new Date().toISOString(),made:false});
  saveDraws();
}
function markDrawMade(id){const idx=drawHistory.findIndex(d=>d.id===id);if(idx>=0){drawHistory[idx].made=true;saveDraws()}}

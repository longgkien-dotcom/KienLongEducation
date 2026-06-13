// ==========================================
// 1. CƠ SỞ DỮ LIỆU ĐA KHÓA HỌC
// ==========================================
const COURSE_DATABASE = {
    "hsk1": {
        title: "HSK1 3.0 - 500 từ",
        wordsPerList: 30,
        data: `
1	爱	ài	động từ	yêu, thích
2	吧	ba	trợ từ	nhé, nhé nhé (đề nghị)
3	八	bā	số	tám
4	爸爸	bàba	danh từ	bố, ba
5	百	bǎi	số	một trăm
6	白天	báitiān	danh từ	ban ngày
7	半	bàn	số	một nửa
8	包子	bāozi	danh từ	bánh bao
9	杯子	bēizi	danh từ	cái cốc
10	本	běn	lượng từ	quyển (sách)
11	边	biān	danh từ	bên, phía
12	病	bìng	danh/động	bệnh, bị bệnh
13	不	bù	phó từ	không
14	不客气	bú kèqi	động từ	không có gì
15	不要	bú yào	phó từ	đừng
16	菜	cài	danh từ	món ăn, rau
17	茶	chá	danh từ	trà
18	唱	chàng	động từ	hát
19	超市	chāoshì	danh từ	siêu thị
20	车	chē	danh từ	xe
21	吃	chī	động từ	ăn
22	穿	chuān	động từ	mặc
23	出租车	chūzūchē	danh từ	taxi
24	大	dà	tính từ	to, lớn
25	打电话	dǎ diànhuà	động từ	gọi điện thoại
26	大家	dàjiā	đại từ	mọi người
27	到	dào	động từ	đến
28	大学	dàxué	danh từ	đại học
29	大学生	dàxuéshēng	danh từ	sinh viên
30	的	de	trợ từ	của
31	第	dì	tiền tố	thứ (số thứ tự)
32	店	diàn	danh từ	cửa hàng
33	点	diǎn	lượng từ	giờ
34	电话	diànhuà	danh từ	điện thoại
35	电脑	diànnǎo	danh từ	máy tính
36	电视	diànshì	danh từ	tivi
37	电影	diànyǐng	danh từ	phim
38	电影院	diànyǐngyuàn	danh từ	rạp chiếu phim
39	弟弟	dìdi	danh từ	em trai
40	东西	dōngxi	danh từ	đồ vật
41	都	dōu	phó từ	đều
42	读	dú	động từ	đọc
43	对	duì	tính/giới	đúng, đối với
44	对不起	duìbuqǐ	động từ	xin lỗi
45	多	duō	tính từ	nhiều
46	多少	duōshao	đại từ	bao nhiêu
47	读书	dúshū	động từ	đọc sách, học
48	二	èr	số	hai
49	儿子	érzi	danh từ	con trai
50	饭	fàn	danh từ	cơm
51	饭店	fàndiàn	danh từ	nhà hàng
52	房间	fángjiān	danh từ	phòng
53	非常	fēicháng	phó từ	rất
54	飞机	fēijī	danh từ	máy bay
55	分	fēn	lượng từ	phút
56	分钟	fēnzhōng	lượng từ	phút
57	高兴	gāoxìng	tính từ	vui
58	个	gè	lượng từ	cái
59	歌	gē	danh từ	bài hát
60	哥哥	gēge	danh từ	anh trai
61	给	gěi	động từ	cho
62	公司	gōngsī	danh từ	công ty
63	工作	gōngzuò	động/danh	làm việc
64	狗	gǒu	danh từ	chó
65	贵	guì	tính từ	đắt
66	国	guó	danh từ	quốc gia
67	还	hái	phó từ	còn, vẫn
68	孩子	háizi	danh từ	đứa trẻ
69	汉语	Hànyǔ	danh từ	tiếng Trung
70	汉字	Hànzì	danh từ	chữ Hán
71	号	hào	danh/lượng	số
72	好	hǎo	tính từ	tốt
73	好吃	hǎochī	tính từ	ngon
74	好看	hǎokàn	tính từ	đẹp
75	好听	hǎotīng	tính từ	hay
76	好玩儿	hǎowánr	tính từ	thú vị
77	和	hé	liên từ	và
78	喝	hē	động từ	uống
79	很	hěn	phó từ	rất
80	后	hòu	danh từ	sau
81	回	huí	động từ	quay về
82	会	huì	động từ	biết
83	火车	huǒchē	danh từ	tàu hỏa
84	几	jǐ	đại/số	mấy
85	家	jiā	danh từ	nhà
86	见	jiàn	động từ	gặp
87	件	jiàn	lượng từ	cái (đồ)
88	叫	jiào	động từ	gọi
89	饺子	jiǎozi	danh từ	sủi cảo
90	家人	jiārén	danh từ	người nhà
91	鸡蛋	jīdàn	danh từ	trứng gà
92	姐姐	jiějie	danh từ	chị gái
93	今年	jīnnián	danh từ	năm nay
94	今天	jīntiān	danh từ	hôm nay
95	九	jiǔ	số	chín
96	觉得	juéde	động từ	cảm thấy
97	开	kāi	động từ	mở
98	开车	kāichē	động từ	lái xe
99	看	kàn	động từ	nhìn
100	看病	kànbìng	động từ	khám bệnh
101	看见	kànjiàn	động từ	nhìn thấy
102	课	kè	danh từ	bài học
103	可以	kěyǐ	động từ	có thể
104	口	kǒu	lượng từ	miệng
105	块	kuài	lượng từ	đồng (tiền)
106	来	lái	động từ	đến
107	老师	lǎoshī	danh từ	giáo viên
108	了	le	trợ từ	rồi
109	冷	lěng	tính từ	lạnh
110	里	lǐ	danh từ	bên trong
111	两	liǎng	số	hai
112	零	líng	số	không
113	六	liù	số	sáu
114	吗	ma	trợ từ	không (nghi vấn)
115	卖	mài	động từ	bán
116	买	mǎi	động từ	mua
117	妈妈	māma	danh từ	mẹ
118	忙	máng	tính từ	bận
119	猫	māo	danh từ	mèo
120	没关系	méi guānxi	động từ	không sao
121	妹妹	mèimei	danh từ	em gái
122	没事	méishì	động từ	không có việc gì
123	没	méi	phó từ	không
124	们	men	hậu tố	số nhiều
125	面包	miànbāo	danh từ	bánh mì
126	面条儿	miàntiáor	danh từ	mì
127	米饭	mǐfàn	danh từ	cơm
128	明年	míngnián	danh từ	năm sau
129	明天	míngtiān	danh từ	ngày mai
130	名字	míngzi	danh từ	tên
131	那	nà	đại từ	kia
132	哪	nǎ	đại từ	nào
133	那边	nàbiān	đại từ	bên kia
134	那个	nàge	đại từ	cái kia
135	哪个	nǎge	đại từ	cái nào
136	那里	nàlǐ	đại từ	ở kia
137	哪里	nǎlǐ	đại từ	ở đâu
138	男	nán	tính từ	nam
139	男朋友	nánpéngyou	danh từ	bạn trai
140	那儿	nàr	đại từ	ở kia
141	哪儿	nǎr	Đại từ	ở đâu
142	那些	nàxiē	Đại từ	những cái đó
143	哪些	nǎxiē	Đại từ	những cái nào
144	呢	ne	Trợ từ	trợ từ nghi vấn / nhấn mạnh
145	能	néng	Động từ khuyết thiếu	có thể
146	你	nǐ	Đại từ	bạn
147	你好	nǐ hǎo	Cụm từ	xin chào
148	年	nián	Danh từ / Lượng từ	năm
149	你们	nǐmen	Đại từ	các bạn
150	您	nín	Đại từ	ngài, ông/bà (kính ngữ)
151	牛奶	niúnǎi	Danh từ	sữa
152	女	nǚ	Tính từ	nữ
153	女儿	nǚ’ér	Danh từ	con gái
154	女朋友	nǚpéngyou	Danh từ	bạn gái
155	女士	nǚshì	Danh từ	quý bà, phụ nữ
156	朋友	péngyou	Danh từ	bạn bè
157	便宜	piányi	Tính từ	rẻ
158	漂亮	piàoliang	Tính từ	xinh đẹp
159	苹果	píngguǒ	Danh từ	táo
160	七	qī	Số từ	bảy
161	前	qián	Danh từ	trước
162	钱	qián	Danh từ	tiền
163	千	qiān	Số từ	nghìn
164	起床	qǐchuáng	Động từ	thức dậy
165	请	qǐng	Động từ	mời, xin
166	请问	qǐngwèn	Động từ	xin hỏi
167	去	qù	Động từ	đi
168	去年	qùnián	Danh từ	năm ngoái
169	热	rè	Tính từ	nóng
170	人	rén	Danh từ	người
171	认识	rènshi	Động từ	quen biết
172	日	rì	Danh từ / Lượng từ	ngày
173	三	sān	Số từ	ba
174	上	shàng	Danh từ / Động từ	trên, lên
175	上班	shàngbān	Động từ	đi làm
176	商店	shāngdiàn	Danh từ	cửa hàng
177	上课	shàngkè	Động từ	lên lớp, học
178	上午	shàngwǔ	Danh từ	buổi sáng
179	上学	shàngxué	Động từ	đi học
180	少	shǎo	Tính từ / Động từ	ít
181	谁	shéi / shuí	Đại từ	ai
182	生病	shēngbìng	Động từ	bị bệnh
183	什么	shénme	Đại từ	cái gì
184	十	shí	Số từ	mười
185	事	shì	Danh từ	việc
186	是	shì	Động từ	là
187	时候	shíhou	Danh từ	lúc, thời điểm
188	时间	shíjiān	Danh từ	thời gian
189	手机	shǒujī	Danh từ	điện thoại di động
190	书	shū	Danh từ	sách
191	书店	shūdiàn	Danh từ	hiệu sách
192	睡	shuì	Động từ	ngủ
193	水	shuǐ	Danh từ	nước
194	水果	shuǐguǒ	Danh từ	trái cây
195	睡觉	shuìjiào	Động từ	đi ngủ
196	说	shuō	Động từ	nói
197	说话	shuōhuà	Động từ	nói chuyện
198	四	sì	Số từ	bốn
199	岁	suì	Lượng từ	tuổi
200	他	tā	Đại từ	anh ấy
201	它	tā	Đại từ	nó (đồ vật / con vật)
202	她	tā	Đại từ	cô ấy
203	太	tài	Phó từ	quá, rất
204	他们	tāmen	Đại từ	họ
205	它们	tāmen	Đại từ	chúng nó (đồ vật / con vật)
206	她们	tāmen	Đại từ	họ (nữ)
207	天	tiān	Danh từ / Lượng từ	trời, ngày
208	天气	tiānqì	Danh từ	thời tiết
209	听	tīng	Động từ	nghe
210	听见	tīngjiàn	Động từ	nghe thấy
211	同学	tóngxué	Danh từ	bạn học
212	外	wài	Danh từ	bên ngoài
213	外边	wàibian	Danh từ	phía ngoài
214	玩	wán	Động từ	chơi
215	晚	wǎn	Tính từ	muộn, tối
216	晚饭	wǎnfàn	Danh từ	bữa tối
217	晚上	wǎnshang	Danh từ	buổi tối
218	喂	wèi	Thán từ	alo (khi nghe điện thoại)
219	问	wèn	Động từ	hỏi
220	问题	wèntí	Danh từ	vấn đề, câu hỏi
221	我	wǒ	Đại từ	tôi
222	我们	wǒmen	Đại từ	chúng tôi
223	五	wǔ	Số từ	số năm
224	午饭	wǔfàn	Danh từ	bữa trưa
225	下	xià	Danh từ / Động từ / Lượng từ	dưới, xuống
226	下雨	xià yǔ	Động từ	mưa
227	下班	xiàbān	Động từ	tan làm
228	下课	xiàkè	Động từ	tan học
229	想	xiǎng	Động từ	muốn, nghĩ
230	先生	xiānsheng	Danh từ	ông, ngài
231	现在	xiànzài	Danh từ	bây giờ
232	小	xiǎo	Tính từ	nhỏ
233	小朋友	xiǎopéngyǒu	Danh từ	trẻ em
234	小时	xiǎoshí	Danh từ	giờ
235	小学	xiǎoxué	Danh từ	tiểu học
236	小学生	xiǎoxuéshēng	Danh từ	học sinh tiểu học
237	下午	xiàwǔ	Danh từ	buổi chiều
238	写	xiě	Động từ	viết
239	些	xiē	Lượng từ	một ít
240	谢谢	xièxie	Động từ	cảm ơn
241	喜欢	xǐhuan	Động từ	thích
242	新	xīn	Tính từ	mới
243	星期	xīngqī	Danh từ	tuần
244	星期日	xīngqīrì	Danh từ	chủ nhật
245	星期天	xīngqītiān	Danh từ	chủ nhật
246	休息	xiūxi	Động từ	nghỉ ngơi
247	学	xué	Động từ	học
248	雪	xuě	Danh từ	tuyết
249	学生	xuéshēng	Danh từ	học sinh
250	学习	xuéxí	Động từ	học tập
251	学校	xuéxiào	Danh từ	trường học
252	要	yào	Động từ	muốn, cần
253	也	yě	Phó từ	cũng
254	一	yī	Số từ	số một
255	一半	yíbàn	Số từ	một nửa
256	一点儿	yìdiǎnr	Số lượng	một chút
257	衣服	yīfu	Danh từ	quần áo
258	医生	yīshēng	Danh từ	bác sĩ
259	一下	yíxià	Số lượng / Phó từ	một chút, một lát
260	一些	yīxiē	Số lượng	một vài
261	医院	yīyuàn	Danh từ	bệnh viện
262	椅子	yǐzi	Danh từ	cái ghế
263	有	yǒu	Động từ	có
264	有的	yǒude	Đại từ	một số
265	有些	yǒuxiē	Đại từ / Phó từ	một vài
266	有（一）点儿	yǒu (yì)diǎnr	Phó từ	hơi, có chút
267	雨	yǔ	Danh từ	mưa
268	元	yuán	Lượng từ	đồng (đơn vị tiền tệ)
269	月	yuè	Danh từ	tháng
270	再	zài	Phó từ	lại, thêm
271	在	zài	Động từ / Giới từ / Phó từ	ở, đang
272	再见	zàijiàn	Động từ	tạm biệt
273	早	zǎo	Tính từ	sớm
274	早饭	zǎofàn	Danh từ	bữa sáng
275	早上	zǎoshang	Danh từ	buổi sáng
276	怎么	zěnme	Đại từ	thế nào
277	怎么样	zěnmeyàng	Đại từ	thế nào, ra sao
278	找	zhǎo	Động từ	tìm
279	这	zhè	Đại từ	này
280	这边	zhèbiān	Đại từ	bên này
281	这个	zhège	Đại từ	cái này
282	这里	zhèlǐ	Đại từ	ở đây
283	真	zhēn	Phó từ / Tính từ	thật, rất
284	正在	zhèngzài	Phó từ	đang
285	这儿	zhèr	Đại từ	chỗ này, ở đây
286	这些	zhèxiē	Đại từ	những cái này
287	只	zhǐ	Lượng từ	con (dùng cho động vật)
288	知道	zhīdào	Động từ	biết
289	中国	Zhōngguó	Danh từ	Trung Quốc
290	中文	Zhōngwén	Danh từ	tiếng Trung
291	中午	zhōngwǔ	Danh từ	buổi trưa
292	中学	zhōngxué	Danh từ	trường trung học
293	中学生	zhōngxuéshēng	Danh từ	học sinh trung học
294	住	zhù	Động từ	ở, cư trú
295	桌子	zhuōzi	Danh từ	cái bàn
296	字	zì	Danh từ	chữ, ký tự
297	坐	zuò	Động từ	ngồi
298	做	zuò	Động từ	làm
299	做饭	zuò fàn	Động từ	nấu ăn
300	昨天	zuótiān	Danh từ	hôm qua
        ` // Bạn dán tiếp HSK1 vào đây
    },
    "hsk2": {
        title: "HSK2 Khóa cơ bản",
        wordsPerList: 30,
        data: `
1	啊	a	trợ từ	à, a
2	爱好	àihào	động, danh	sở thích
3	白色	báisè	danh	màu trắng
4	班	bān	danh, lượng	lớp
5	帮	bāng	động	giúp
6	帮忙	bāngmáng	động	giúp đỡ
7	包	bāo	danh, động	túi
8	本子	běnzi	danh	vở
9	比	bǐ	động, giới	so sánh
10	笔	bǐ	danh, lượng	bút
11	别	bié	phó	đừng
12	不好意思	bù hǎoyìsi	cụm	ngại, xin lỗi
13	不错	búcuò	tính	không tệ
14	长	cháng	tính	dài
15	车站	chēzhàn	danh	trạm xe
16	出	chū	động	ra
17	床	chuáng	danh	giường
18	出国	chūguó	động	ra nước ngoài
19	出来	chūlái	động	đi ra
20	出门	chūmén	động	ra ngoài
21	出去	chūqù	động	đi ra
22	词	cí	danh	từ
23	次	cì	lượng	lần
24	从	cóng	giới	từ
25	从小	cóngxiǎo	phó	từ nhỏ
26	错	cuò	tính	sai
27	打	dǎ	động	đánh
28	打车	dǎchē	động	bắt taxi
29	打开	dǎkāi	động	mở
30	但	dàn	liên	nhưng
31	但是	dànshì	liên	nhưng
32	得	de	trợ	
33	地	de	trợ	
34	等	děng	động	đợi
35	点	diǎn	danh, lượng	điểm
36	地铁	dìtiě	danh	tàu điện ngầm
37	动	dòng	động	động
38	懂	dǒng	động	hiểu
39	饭馆	fànguǎn	danh	nhà hàng
40	飞	fēi	động	bay
41	高	gāo	tính	cao
42	告诉	gàosu	động	nói
43	高中	gāozhōng	danh	cấp 3
44	跟	gēn	giới, liên	với
45	个子	gèzi	danh	chiều cao
46	公交车	gōngjiāochē	danh	xe buýt
47	过	guo	trợ	đã
48	过	guò	động	qua
49	过来	guòlái	động	qua đây
50	过年	guònián	động	ăn tết
51	过去	guòqù	động	đi qua
52	还是	háishi	liên	hay là
53	黑色	hēisè	danh	màu đen
54	红茶	hóngchá	danh	trà đen
55	红色	hóngsè	danh	màu đỏ
56	后面	hòumiàn	danh	phía sau
57	画	huà	động, danh	vẽ
58	花	huā	danh	hoa
59	花	huā	động	tiêu
60	坏	huài	tính	xấu
61	回来	huílái	động	quay lại
62	回去	huíqù	động	quay về
63	间	jiān	lượng	gian
64	教	jiāo	động	dạy
65	教室	jiàoshì	danh	lớp học
66	机场	jīchǎng	danh	sân bay
67	记得	jìde	động	nhớ
68	介绍	jièshào	động	giới thiệu
69	进	jìn	động	vào
70	近	jìn	tính	gần
71	经常	jīngcháng	phó	thường xuyên
72	进来	jìnlái	động	vào đây
73	进去	jìnqù	động	đi vào
74	机票	jīpiào	danh	vé máy bay
75	就	jiù	phó	liền
76	酒店	jiǔdiàn	danh	khách sạn
77	咖啡	kāfēi	danh	cà phê
78	开始	kāishǐ	động	bắt đầu
79	开学	kāixué	động	khai giảng
80	考	kǎo	động	thi
81	考试	kǎoshì	động, danh	thi
82	可能	kěnéng	động, tính	có thể
83	快	kuài	tính, phó	nhanh
84	快乐	kuàilè	tính	vui
85	快要	kuàiyào	phó	sắp
86	裤子	kùzi	danh	quần
87	篮球	lánqiú	danh	bóng rổ
88	累	lèi	tính	mệt
89	离	lí	động	cách
90	里面	lǐmiàn	danh	bên trong
91	楼	lóu	danh	tòa nhà
92	路	lù	danh	đường
93	绿茶	lǜchá	danh	trà xanh
94	绿色	lǜsè	danh	màu xanh
95	路上	lùshang	danh	trên đường
96	旅游	lǚyóu	động	du lịch
97	慢	màn	tính	chậm
98	每	měi	đại	mỗi
99	没意思	méi yìsi	cụm	chán
100	门	mén	danh	cửa
101	门口	ménkǒu	danh	cửa ra vào
102	门票	ménpiào	danh	vé
103	面	miàn	danh	mì
104	名	míng	danh, lượng	tên
105	拿	ná	động	cầm
106	奶茶	nǎichá	danh	trà sữa
107	奶奶	nǎinai	danh	bà
108	那么	nàme	đại, liên	như vậy
109	男孩儿	nánháir	danh	bé trai
110	那样	nàyàng	đại	như vậy
111	鸟	niǎo	danh	chim
112	女孩儿	nǚháir	danh	bé gái
113	旁边	pángbiān	danh	bên cạnh
114	跑	pǎo	động	chạy
115	跑步	pǎobù	động	chạy bộ
116	票	piào	danh	vé
117	前面	qiánmiàn	danh	phía trước
118	起来	qǐlái	động	đứng dậy
119	晴	qíng	tính	trời nắng
120	球	qiú	danh	bóng
121	妻子	qīzi	danh	vợ
122	让	ràng	động	cho phép
123	肉	ròu	danh	thịt
124	商场	shāngchǎng	danh	trung tâm thương mại
125	上来	shànglái	động	lên đây
126	上面	shàngmiàn	danh	phía trên
127	上去	shàngqù	động	đi lên
128	上网	shàngwǎng	động	lên mạng
129	生日	shēngrì	danh	sinh nhật
130	身体	shēntǐ	danh	cơ thể
131	时	shí	danh, lượng	giờ
132	事情	shìqing	danh	sự việc
133	手	shǒu	danh	tay
134	手表	shǒubiǎo	danh	đồng hồ
135	书包	shūbāo	danh	cặp sách
136	舒服	shūfu	tính	dễ chịu
137	送	sòng	động	tặng
138	虽然	suīrán	liên	mặc dù
139	所以	suǒyǐ	liên	vì vậy
140	疼	téng	tính, động	đau
141	题	tí	danh	đề
142	踢	tī	động	đá
143	条	tiáo	lượng	cái
144	跳舞	tiàowǔ	động	nhảy múa
145	头	tóu	danh	đầu
146	外国	wàiguó	danh	nước ngoài
147	外面	wàimiàn	danh	bên ngoài
148	完	wán	động	xong
149	万	wàn	số	vạn
150	忘	wàng	động	quên
151	往	wǎng	động, giới	hướng về
152	网上	wǎngshang	danh	trên mạng
153	位	wèi	lượng	vị
154	为什么	wèishénme	đại	tại sao
155	洗	xǐ	động	rửa
156	下来	xiàlái	động	xuống
157	下面	xiàmiàn	danh	phía dưới
158	笑	xiào	động	cười
159	小孩儿	xiǎoháir	danh	trẻ con
160	小时候	xiǎoshíhou	danh	lúc nhỏ
161	下去	xiàqù	động	đi xuống
162	姓	xìng	danh, động	họ
163	姓名	xìngmíng	danh	họ tên
164	洗手间	xǐshǒujiān	danh	nhà vệ sinh
165	希望	xīwàng	động	hy vọng
166	眼睛	yǎnjing	danh	mắt
167	颜色	yánsè	danh	màu sắc
168	药	yào	danh	thuốc
169	药店	yàodiàn	danh	tiệm thuốc
170	爷爷	yéye	danh	ông
171	一会儿	yíhuìr	danh	một lúc
172	已经	yǐjīng	phó	đã
173	阴	yīn	tính	âm u
174	因为	yīnwèi	liên	bởi vì
175	一起	yìqǐ	phó	cùng
176	意思	yìsi	danh	ý nghĩa
177	游	yóu	động	chơi
178	右	yòu	danh	bên phải
179	有意思	yǒuyìsi	tính	thú vị
180	右边	yòubiān	danh	bên phải
181	有时	yǒushí	phó	có lúc
182	游泳	yóuyǒng	động	bơi
183	鱼	yú	danh	cá
184	远	yuǎn	tính	xa
185	运动	yùndòng	động	vận động
186	站	zhàn	danh	trạm
187	丈夫	zhàngfu	danh	chồng
188	着	zhe	trợ	đang
189	这么	zhème	đại	như thế
190	正	zhèng	phó, tính	đang
191	这样	zhèyàng	đại	như vậy
192	周	zhōu	danh	tuần
193	准备	zhǔnbèi	động	chuẩn bị
194	自己	zìjǐ	đại	bản thân
195	走	zǒu	động	đi
196	走路	zǒulù	động	đi bộ
197	最	zuì	phó	nhất
198	左	zuǒ	danh	bên trái
199	左边	zuǒbiān	danh	bên trái
200	足球	zúqiú	danh	bóng đá
        ` // Bạn dán tiếp HSK2 vào đây
    },
    "hsk3": {
        title: "HSK3 Khóa giao tiếp",
        wordsPerList: 30,
        data: `
1	啊	a	trợ từ	à, ơi, nhé
2	还	hái	phó từ	vẫn, còn, lại
3	把	bǎ	giới từ	đem, cầm, lấy
4	过	guò	trợ từ / động từ	từng, qua, vượt qua
5	如果	rúguǒ	liên từ	nếu như
6	只	zhǐ	phó từ / lượng từ	chỉ, con (động vật)
7	被	bèi	giới từ	bị (bị động)
8	跟	gēn	giới từ	cùng, với, theo
9	自己	zìjǐ	đại từ	bản thân, mình
10	用	yòng	động từ	dùng, sử dụng
11	像	xiàng	động từ	giống như
12	为	wèi	giới từ	vì, cho
13	需要	xūyào	động từ	cần, cần phải
14	应该	yīnggāi	động từ khuyết	nên, phải
15	起来	qǐlái	động từ	đứng dậy, bắt đầu
16	才	cái	phó từ	mới, vừa mới
17	又	yòu	phó từ	lại (xảy ra lần nữa)
18	拿	ná	động từ	cầm, lấy
19	更	gèng	phó từ	càng, hơn nữa
20	带	dài	động từ	mang, dẫn theo
21	然后	ránhòu	liên từ	sau đó, rồi thì
22	一样	yīyàng	tính từ	giống nhau
23	当然	dāngrán	phó từ	đương nhiên, tất nhiên
24	相信	xiāngxìn	động từ	tin tưởng
25	认为	rènwéi	động từ	cho rằng, nghĩ rằng
26	明白	míngbai	động từ	hiểu, rõ ràng
27	一直	yīzhí	phó từ	luôn, suốt
28	地方	dìfang	danh từ	nơi chốn, địa điểm
29	离开	líkāi	động từ	rời khỏi
30	一定	yīdìng	phó từ	nhất định
31	还是	háishì	liên từ / phó từ	hay là, vẫn là
32	发现	fāxiàn	động từ	phát hiện, nhận ra
33	而且	érqiě	liên từ	hơn nữa, và
34	必须	bìxū	động từ khuyết	phải, bắt buộc
35	放	fàng	động từ	đặt, thả, để
36	为了	wèile	giới từ	để, nhằm
37	地	de	trợ từ cấu trúc	(biểu thị trạng thái, cách thức)
38	向	xiàng	giới từ	hướng về, tới
39	老	lǎo	tính từ	già, cũ
40	位	wèi	lượng từ	vị, người (lịch sự)
41	先	xiān	phó từ	trước tiên
42	种	zhǒng	danh từ / lượng từ	loại, kiểu
43	最后	zuìhòu	phó từ / danh từ	cuối cùng
44	其他	qítā	đại từ	cái khác, người khác
45	记得	jìde	động từ	nhớ, ghi nhớ
46	或者	huòzhě	liên từ	hoặc là
47	过去	guòqù	danh từ / động từ	quá khứ, đi qua
48	担心	dānxīn	động từ	lo lắng
49	条	tiáo	lượng từ	cành, sợi, con (cá, đường…)
50	以前	yǐqián	danh từ / phó từ	trước đây
51	长	cháng / zhǎng	tính từ / động từ	dài / lớn lên, trưởng thành
52	世界	shìjiè	danh từ	thế giới
53	重要	zhòngyào	tính từ	quan trọng
54	别人	biéren	danh từ	người khác
55	机会	jīhuì	danh từ	cơ hội
56	张	zhāng	lượng từ	tờ, tấm, bức (giấy, ảnh, bàn…)
57	接	jiē	động từ	đón, nhận, tiếp
58	比赛	bǐsài	danh từ / động từ	thi đấu, cuộc thi
59	关系	guānxi	danh từ	quan hệ, mối liên hệ
60	马上	mǎshàng	phó từ	ngay lập tức
61	决定	juédìng	danh từ / động từ	quyết định
62	关于	guānyú	giới từ	về, liên quan đến
63	难	nán	tính từ	khó
64	了解	liǎojiě	động từ	hiểu rõ, tìm hiểu
65	站	zhàn	danh từ / động từ	trạm, đứng
66	结束	jiéshù	động từ	kết thúc
67	清楚	qīngchu	tính từ	rõ ràng, hiểu rõ
68	愿意	yuànyì	động từ	sẵn lòng, đồng ý
69	花	huā	danh từ / động từ	hoa / tiêu (tiền, thời gian)
70	照片	zhàopiàn	danh từ	bức ảnh
71	欢迎	huānyíng	động từ	hoan nghênh, chào mừng
72	总是	zǒngshì	phó từ	luôn luôn, lúc nào cũng
73	嘴	zuǐ	danh từ	miệng
74	参加	cānjiā	động từ	tham gia
75	办法	bànfǎ	danh từ	cách, biện pháp
76	选择	xuǎnzé	động từ	lựa chọn
77	坏	huài	tính từ	hư, xấu, hỏng
78	打算	dǎsuàn	động từ / danh từ	dự định, kế hoạch
79	试	shì	động từ	thử
80	特别	tèbié	phó từ / tính từ	đặc biệt, vô cùng
81	注意	zhùyì	động từ	chú ý
82	其实	qíshí	phó từ	thật ra, kỳ thực
83	小心	xiǎoxīn	động từ / tính từ	cẩn thận
84	久	jiǔ	tính từ	lâu, dài (thời gian)
85	只有	zhǐyǒu	liên từ	chỉ có… mới…
86	马	mǎ	danh từ	ngựa
87	讲	jiǎng	động từ	nói, giảng, kể
88	故事	gùshi	danh từ	câu chuyện
89	换	huàn	động từ	đổi, thay đổi
90	结婚	jiéhūn	động từ	kết hôn
91	段	duàn	lượng từ	đoạn, quãng
92	努力	nǔlì	động từ / tính từ	nỗ lực, cố gắng
93	害怕	hàipà	động từ	sợ hãi
94	发	fā	động từ	gửi, phát, sinh ra
95	刚才	gāngcái	danh từ / phó từ	vừa nãy, mới vừa rồi
96	节目	jiémù	danh từ	tiết mục, chương trình
97	辆	liàng	lượng từ	chiếc (xe cộ)
98	万	wàn	số từ	mười nghìn
99	关	guān	động từ	đóng, tắt, liên quan
100	解决	jiějué	động từ	giải quyết
101	办公室	bàngōngshì	danh từ	văn phòng
102	奇怪	qíguài	tính từ	kỳ lạ, lạ lùng
103	同意	tóngyì	động từ	đồng ý
104	游戏	yóuxì	danh từ	trò chơi
105	帮忙	bāngmáng	động từ	giúp đỡ
106	国家	guójiā	danh từ	quốc gia, đất nước
107	最近	zuìjìn	danh từ / phó từ	gần đây
108	声音	shēngyīn	danh từ	âm thanh, giọng nói
109	可爱	kě’ài	tính từ	dễ thương, đáng yêu
110	分	fēn	danh từ / động từ	điểm, phút, chia ra
111	完成	wánchéng	động từ	hoàn thành
112	半	bàn	số từ	nửa
113	要求	yāoqiú	danh từ / động từ	yêu cầu
114	除了	chúle	giới từ	ngoài ra, trừ
115	容易	róngyì	tính từ	dễ dàng
116	教	jiāo	động từ	dạy
117	脸	liǎn	danh từ	khuôn mặt
118	简单	jiǎndān	tính từ	đơn giản
119	检查	jiǎnchá	động từ	kiểm tra
120	音乐	yīnyuè	danh từ	âm nhạc
121	越	yuè	phó từ	càng… càng…
122	照顾	zhàogù	động từ	chăm sóc
123	聪明	cōngming	tính từ	thông minh
124	甜	tián	tính từ	ngọt
125	突然	tūrán	phó từ / tính từ	đột nhiên, bất ngờ
126	终于	zhōngyú	phó từ	cuối cùng thì
127	船	chuán	danh từ	thuyền, tàu
128	口	kǒu	lượng từ / danh từ	miệng, khẩu (người)
129	回答	huídá	động từ	trả lời
130	礼物	lǐwù	danh từ	quà tặng
131	头发	tóufa	danh từ	tóc
132	关心	guānxīn	động từ	quan tâm
133	脚	jiǎo	danh từ	chân
134	生气	shēngqì	động từ	tức giận
135	哭	kū	động từ	khóc
136	画	huà	danh từ / động từ	bức tranh / vẽ
137	年轻	niánqīng	tính từ	trẻ, trẻ tuổi
138	包	bāo	danh từ / động từ	túi, bao, gói
139	腿	tuǐ	danh từ	chân, đùi
140	忘记	wàngjì	động từ	quên
141	搬	bān	động từ	dọn, chuyển
142	楼	lóu	danh từ	tòa nhà, tầng
143	遇到	yùdào	động từ	gặp phải, bắt gặp
144	新闻	xīnwén	danh từ	tin tức
145	比较	bǐjiào	động từ / phó từ	so sánh, khá là
146	双	shuāng	lượng từ	đôi (giày, đũa…)
147	见面	jiànmiàn	động từ	gặp mặt
148	经常	jīngcháng	phó từ	thường xuyên
149	城市	chéngshì	danh từ	thành phố
150	一会儿	yíhuìr	danh từ / phó từ	một lúc, lát nữa
151	附近	fùjìn	danh từ	khu vực gần, lân cận
152	借	jiè	động từ	mượn, cho mượn
153	影响	yǐngxiǎng	danh từ / động từ	ảnh hưởng
154	认真	rènzhēn	tính từ	chăm chỉ, nghiêm túc
155	米	mǐ	danh từ	gạo, mét
156	差	chà	tính từ	kém, tệ; thiếu
157	银行	yínháng	danh từ	ngân hàng
158	安静	ānjìng	tính từ	yên tĩnh
159	多么	duōme	phó từ	biết bao, thật là
160	饿	è	tính từ	đói
161	根据	gēnjù	giới từ / danh từ	căn cứ theo, dựa vào
162	几乎	jīhū	phó từ	hầu như, gần như
163	后来	hòulái	phó từ	sau này, về sau
164	动物	dòngwù	danh từ	động vật
165	西	xī	danh từ	phía tây
166	一边	yìbiān	liên từ	vừa… vừa…
167	舒服	shūfu	tính từ	dễ chịu, thoải mái
168	一般	yìbān	phó từ / tính từ	thông thường, nói chung
169	叔叔	shūshu	danh từ	chú, bác trai
170	疼	téng	tính từ	đau
171	迟到	chídào	động từ	đến muộn
172	历史	lìshǐ	danh từ	lịch sử
173	啤酒	píjiǔ	danh từ	bia
174	短	duǎn	tính từ	ngắn
175	经过	jīngguò	động từ / giới từ	đi qua, trải qua
176	周末	zhōumò	danh từ	cuối tuần
177	班	bān	danh từ	lớp, ca, kíp
178	习惯	xíguàn	danh từ / động từ	thói quen, quen
179	公园	gōngyuán	danh từ	công viên
180	干净	gānjìng	tính từ	sạch sẽ
181	鸟	niǎo	danh từ	chim
182	健康	jiànkāng	danh từ / tính từ	sức khỏe, khỏe mạnh
183	树	shù	danh từ	cây
184	蛋糕	dàngāo	danh từ	bánh kem
185	元	yuán	danh từ	nhân dân tệ, đồng
186	客人	kèrén	danh từ	khách
187	会议	huìyì	danh từ	cuộc họp, hội nghị
188	奶奶	nǎinai	danh từ	bà nội
189	裤子	kùzi	danh từ	quần
190	邻居	línjū	danh từ	hàng xóm
191	经理	jīnglǐ	danh từ	giám đốc, quản lý
192	层	céng	lượng từ	tầng, lớp
193	灯	dēng	danh từ	đèn
194	练习	liànxí	danh từ / động từ	luyện tập
195	爷爷	yéye	danh từ	ông nội
196	蓝	lán	tính từ	màu xanh lam
197	难过	nánguò	tính từ	buồn, khổ sở
198	中间	zhōngjiān	danh từ	ở giữa
199	帽子	màozi	danh từ	mũ, nón
200	司机	sījī	danh từ	tài xế
201	旧	jiù	tính từ	cũ
202	满意	mǎnyì	tính từ	hài lòng
203	骑	qí	động từ	cưỡi (xe, ngựa)
204	太阳	tàiyáng	danh từ	mặt trời
205	极	jí	phó từ	vô cùng, cực kỳ
206	主要	zhǔyào	tính từ	chủ yếu
207	同事	tóngshì	danh từ	đồng nghiệp
208	鼻子	bízi	danh từ	mũi
209	角	jiǎo	danh từ	góc, sừng, hào (tiền)
210	变化	biànhuà	danh từ / động từ	thay đổi
211	东	dōng	danh từ	phía đông
212	年级	niánjí	danh từ	khối, lớp (trong trường)
213	环境	huánjìng	danh từ	môi trường
214	胖	pàng	tính từ	béo, mập
215	地图	dìtú	danh từ	bản đồ
216	面包	miànbāo	danh từ	bánh mì
217	耳朵	ěrduo	danh từ	tai
218	裙子	qúnzi	danh từ	váy
219	新鲜	xīnxiān	tính từ	tươi, mới mẻ
220	放心	fàngxīn	động từ	yên tâm
221	聊天	liáotiān	động từ	nói chuyện, tán gẫu
222	南	nán	danh từ	phía nam
223	热情	rèqíng	tính từ	nhiệt tình
224	信用卡	xìnyòngkǎ	danh từ	thẻ tín dụng
225	电梯	diàntī	danh từ	thang máy
226	方便	fāngbiàn	tính từ	tiện lợi
227	洗手间	xǐshǒujiān	danh từ	nhà vệ sinh
228	洗澡	xǐzǎo	động từ	tắm rửa
229	饮料	yǐnliào	danh từ	đồ uống
230	校长	xiàozhǎng	danh từ	hiệu trưởng
231	水平	shuǐpíng	danh từ	trình độ
232	作业	zuòyè	danh từ	bài tập (về nhà)
233	衬衫	chènshān	danh từ	áo sơ mi
234	成绩	chéngjì	danh từ	thành tích, điểm số
235	碗	wǎn	danh từ	bát, chén
236	阿姨	āyí	danh từ	cô, dì
237	图书馆	túshūguǎn	danh từ	thư viện
238	文化	wénhuà	danh từ	văn hóa
239	绿	lǜ	tính từ	màu xanh lá
240	打扫	dǎsǎo	động từ	quét dọn
241	草	cǎo	danh từ	cỏ
242	冰箱	bīngxiāng	danh từ	tủ lạnh
243	数学	shùxué	danh từ	toán học
244	自行车	zìxíngchē	danh từ	xe đạp
245	着急	zháojí	động từ / tính từ	lo lắng, sốt ruột
246	瘦	shòu	tính từ	gầy, ốm
247	提高	tígāo	động từ	nâng cao, cải thiện
248	起飞	qǐfēi	động từ	cất cánh (máy bay)
249	矮	ǎi	tính từ	thấp, lùn
250	地铁	dìtiě	danh từ	tàu điện ngầm
251	体育	tǐyù	danh từ	thể dục, thể thao
252	刻	kè	danh từ / lượng từ	khắc, phút (15 phút)
253	护照	hùzhào	danh từ	hộ chiếu
254	节日	jiérì	danh từ	ngày lễ, tết
255	盘子	pánzi	danh từ	cái đĩa
256	一共	yígòng	phó từ	tổng cộng
257	瓶子	píngzi	danh từ	chai, lọ
258	街道	jiēdào	danh từ	con phố, đường phố
259	锻炼	duànliàn	động từ	rèn luyện, tập thể dục
260	感冒	gǎnmào	động từ / danh từ	cảm, bị cảm
261	爱好	àihào	danh từ / động từ	sở thích, yêu thích
262	超市	chāoshì	danh từ	siêu thị
263	月亮	yuèliang	danh từ	mặt trăng
264	饱	bǎo	tính từ	no
265	有名	yǒumíng	tính từ	nổi tiếng
266	笔记本	bǐjìběn	danh từ	sổ ghi chép, laptop
267	香蕉	xiāngjiāo	danh từ	chuối
268	夏	xià	danh từ	mùa hè
269	菜单	càidān	danh từ	thực đơn
270	上网	shàngwǎng	động từ	lên mạng
271	北方	běifāng	danh từ	miền Bắc
272	季节	jìjié	danh từ	mùa, thời tiết theo mùa
273	发烧	fāshāo	động từ	sốt
274	渴	kě	tính từ	khát
275	不但	bùdàn	liên từ	không chỉ
276	空调	kōngtiáo	danh từ	máy điều hòa
277	照相机	zhàoxiàngjī	danh từ	máy ảnh
278	春	chūn	danh từ	mùa xuân
279	伞	sǎn	danh từ	ô, dù
280	公斤	gōngjīn	danh từ	kilogram (kg)
281	个子	gèzi	danh từ	vóc dáng, chiều cao
282	熊猫	xióngmāo	danh từ	gấu trúc
283	刷牙	shuāyá	động từ	đánh răng
284	复习	fùxí	động từ	ôn tập
285	冬	dōng	danh từ	mùa đông
286	请假	qǐngjià	động từ	xin nghỉ phép
287	中文	zhōngwén	danh từ	tiếng Trung
288	秋	qiū	danh từ	mùa thu
289	句子	jùzi	danh từ	câu (văn)
290	行李箱	xínglixiāng	danh từ	vali, rương hành lý
291	筷子	kuàizi	danh từ	đũa
292	皮鞋	píxié	danh từ	giày da
293	爬山	páshān	động từ	leo núi
294	黑板	hēibǎn	danh từ	bảng đen
295	感兴趣	gǎn xìngqù	động từ	có hứng thú
296	词典	cídiǎn	danh từ	từ điển
297	留学	liúxué	động từ	du học
298	刮风	guāfēng	động từ	thổi gió
299	黄河	Huáng Hé	danh từ	sông Hoàng Hà
300	电子邮件	diànzǐ yóujiàn	danh từ	thư điện tử, email
        ` // Bạn dán tiếp HSK3 vào đây
    },
    "hsk4": {
        title: "HSK4 Khóa trung cấp",
        wordsPerList: 30,
        data: `
1 爱情 àiqíng danh tình yêu
2 安排 ānpái động sắp xếp
3 安全 ānquán tính an toàn
4 按时 ànshí phó đúng giờ
5 按照 ànzhào giới dựa theo, theo như
6 百分之 bǎifēnzhī cụm phần trăm
7 棒 bàng tính tuyệt vời, giỏi
8 包子 bāozi danh bánh bao
9 保护 bǎohù động bảo vệ
10 保证 bǎozhèng động bảo đảm
11 报名 bàomíng động đăng ký
12 抱 bào động ôm
13 抱歉 bàoqiàn tính xin lỗi, có lỗi
14 倍 bèi lượng lần, gấp bội
15 本来 běnlái phó vốn dĩ
16 笨 bèn tính ngốc nghếch
17 比如 bírú động ví dụ
18 毕业 bìyè động tốt nghiệp
19 遍 biàn lượng lần (từ đầu đến cuối)
20 标准 biāozhǔn danh, tính tiêu chuẩn
21 表格 biǎogé danh bảng biểu
22 表示 biǎoshì động biểu thị, thể hiện
23 表演 biǎoyǎn động biểu diễn
24 表扬 biǎoyáng động tuyên dương, khen ngợi
25 饼干 bǐnggān danh bánh quy
26 并且 bìngqiě liên đồng thời, và
27 博士 bóshì danh tiến sĩ
28 不但 búdàn liên không những
29 不过 búguò liên nhưng, có điều
30 不得不 bùdébù phó đành phải, không thể không
31  不管  bùguǎn  liên  cho dù
32  不仅  bùjǐn  liên  không những
33  部分  bùfen  danh  phần, bộ phận
34  擦  cā  động  lau, chùi
35  猜  cāi  động  đoán
36  材料  cáiliào  danh  tài liệu
37  参观  cānguān  động  tham quan
38  餐厅  cāntīng  danh  nhà hàng
39  厕所  cèsuǒ  danh  nhà vệ sinh
40  差不多  chàbuduō  phó, tính  gần như, xấp xỉ
41  长城  chángchéng  danh  Trường Thành
42  长江  chángjiāng  danh  Trường Giang
43  尝  cháng  động  nếm
44  场  chǎng  lượng  trận, sân
45  超过  chāoguò  động  vượt quá
46  吵  chǎo  tính, động  ồn ào, cãi nhau
47  成功  chénggōng  tính, động  thành công
48  成为  chéngwéi  động  trở thành
49  诚实  chéngshí  tính  trung thực
50  乘坐  chéngzuò  động  ngồi (xe, tàu)
51  吃惊  chījīng  động  ngạc nhiên
52  重新  chóngxīn  phó  làm lại, lại lần nữa
53  抽烟  chōuyān  động  hút thuốc
54  出差  chūchāi  động  đi công tác
55  出发  chūfā  động  xuất phát
56  出生  chūshēng  động  sinh ra
57  出现  chūxiàn  động  xuất hiện
58  厨房  chúfáng  danh  nhà bếp
59  传真  chuánzhēn  danh  fax
60  窗户  chuānghu  danh  cửa sổ
61  词语  cíyǔ  danh  từ ngữ
62  从来  cónglái  phó  từ trước đến nay
63  粗心  cūxīn  tính  cẩu thả
64  存  cún  động  lưu, gửi (tiền)
65  错误  cuòwù  danh, tính  lỗi, sai lầm
66  答案  dá'àn  danh  đáp án
67  打扮  dǎban  động  trang điểm, ăn mặc
68  打扰  dǎrǎo  động  làm phiền
69  打印  dǎyìn  động  in ấn
70  打招呼  dǎ zhāohu  động  chào hỏi
71  打折  dǎzhé  động  giảm giá
72  打针  dǎzhēn  động  tiêm
73  大概  dàgài  phó, tính  có lẽ, khoảng
74  大使馆  dàshǐguǎn  danh  đại sứ quán
75  大约  dàyuē  phó  khoảng chừng
76  大夫  dàifu  danh  bác sĩ
77  戴  dài  động  đội, đeo
78  当  dāng  động  làm (nghề)
79  当时  dāngshí  danh  lúc đó
80  刀  dāo  danh  con dao
81  导游  dǎoyóu  danh  hướng dẫn viên
82  倒  dǎo  động  đổ, ngã
83  到处  dàochù  phó  khắp nơi
84  到底  dàodǐ  phó  rốt cuộc
85  道歉  dàoqiàn  động  xin lỗi
86  得意  déyì  tính  đắc ý
87  得  děi  trợ  phải
88  登机牌  dēngjīpái  danh  thẻ lên máy bay
89  等  děng  trợ  vân vân
90  低  dī  tính  thấp
91  底  dǐ  danh  đáy
92  地点  dìdiǎn  danh  địa điểm
93  地球  dìqiú  danh  trái đất
94  地址  dìzhǐ  danh  địa chỉ
95  调查  diàochá  động, danh  điều tra
96  掉  diào  động  rơi
97  丢  diū  động  mất
98  动作  dòngzuò  danh  động tác
99  堵车  dǔchē  động  tắc đường
100  肚子  dùzi  danh  bụng
101  断  duàn  động  đứt, gãy
102  对  duì  tính  đúng
103  对话  duìhuà  danh, động  đối thoại
104  对面  duìmiàn  danh  đối diện
105  顿  dùn  lượng  bữa (ăn)
106  朵  duǒ  lượng  đóa (hoa)
107  而  ér  liên  mà, nhưng
108  儿童  értóng  danh  trẻ em
109  发  fā  động  phát
110  发生  fāshēng  động  xảy ra
111  发展  fāzhǎn  động  phát triển
112  法律  fǎlǜ  danh  pháp luật
113  翻译  fānyì  động, danh  dịch thuật
114  烦恼  fánnǎo  tính, danh  phiền não
115  反对  fǎnduì  động  phản đối
116  方法  fāngfǎ  danh  phương pháp
117  方面  fāngmiàn  danh  phương diện
118  方向  fāngxiàng  danh  phương hướng
119  房东  fángdōng  danh  chủ nhà
120  放弃  fàngqì  động  từ bỏ
121  放暑假  fàng shǔjià  động  nghỉ hè
122  放松  fàngsōng  động  thư giãn
123  费用  fèiyòng  danh  chi phí
124  份  fèn  lượng  phần
125  丰富  fēngfù  tính  phong phú
126  否则  fǒuzé  liên  nếu không thì
127  符合  fúhé  động  phù hợp
128  父亲  fùqīn  danh  cha
129  付款  fùkuǎn  động  thanh toán
130  负责  fùzé  động, tính  phụ trách
131  复印  fùyìn  động  photocopy
132  复杂  fùzá  tính  phức tạp
133  富  fù  tính  giàu có
134  改变  gǎibiàn  động  thay đổi
135  干杯  gānbēi  động  cạn ly
136  赶  gǎn  động  đuổi theo
137  敢  gǎn  động  dám
138  感动  gǎndòng  động  cảm động
139  感觉  gǎnjué  danh, động  cảm giác
140  感情  gǎnqíng  danh  tình cảm
141  感谢  gǎnxiè  động  cảm ơn
142  干  gàn  động  làm
143  刚才  gāngcái  danh  vừa mới
144  刚刚  gānggāng  phó  vừa mới
145  高级  gāojí  tính  cao cấp
146  工资  gōngzī  danh  tiền lương
147  公里  gōnglǐ  lượng  kilomet
148  功夫  gōngfu  danh  công phu, thời gian
149  共同  gòngtóng  tính  chung
150  购物  gòuwù  động  mua sắm
151  够  gòu  động, phó  đủ
152  估计  gūjì  động  ước tính
153  鼓励  gǔlì  động  khuyến khích
154  故意  gùyì  phó  cố ý
155  顾客  gùkè  danh  khách hàng
156  挂  guà  động  treo
157  关键  guānjiàn  danh, tính  then chốt
158  观众  guānzhòng  danh  khán giả
159  管理  guǎnlǐ  động  quản lý
160  光  guāng  danh, phó  ánh sáng, nhẵn bóng
161  广播  guǎngbō  danh  phát thanh
162  广告  guǎnggào  danh  quảng cáo
163  逛  guàng  động  dạo phố
164  规定  guīdìng  danh, động  quy định
165  国籍  guójí  danh  quốc tịch
166  国际  guójì  tính  quốc tế
167  果汁  guǒzhī  danh  nước ép
168  过程  guòchéng  danh  quá trình
169  海洋  hǎiyáng  danh  đại dương
170  害羞  hàixiū  tính  xấu hổ
171  寒假  hánjià  danh  kỳ nghỉ đông
172  汗  hàn  danh  mồ hôi
173  航班  hángbān  danh  chuyến bay
174  好处  hǎochu  danh  điểm tốt
175  好像  hǎoxiàng  phó  hình như
176  号码  hàomǎ  danh  số
177  合格  hégé  tính  đạt tiêu chuẩn
178  合适  héshì  tính  phù hợp
179  盒子  hézi  danh  hộp
180  后悔  hòuhuǐ  động  hối hận
181  厚  hòu  tính  dày
182  互联网  hùliánwǎng  danh  internet
183  互相  hùxiāng  phó  lẫn nhau
184  护士  hùshi  danh  y tá
185  怀疑  huáiyí  động  nghi ngờ
186  回忆  huíyì  động, danh  hồi ức
187  活动  huódòng  danh, động  hoạt động
188  活泼  huópō  tính  hoạt bát
189  火  huǒ  danh  lửa
190  获得  huòdé  động  giành được
191  积极  jījí  tính  tích cực
192  积累  jīlěi  động  tích lũy
193  基础  jīchǔ  danh  cơ sở
194  激动  jīdòng  tính  xúc động
195  及时  jíshí  phó  kịp thời
196  即使  jíshǐ  liên  cho dù
197  计划  jìhuà  danh, động  kế hoạch
198  计算机  jìsuànjī  danh  máy tính
199  记者  jìzhě  danh  phóng viên
200  技术  jìshù  danh  kỹ thuật
201  既然  jìrán  liên  đã
202  继续  jìxù  động  tiếp tục
203  寄  jì  động  gửi
204  加班  jiābān  động  tăng ca
205  加油  jiāyóu  động  cố lên
206  家具  jiājù  danh  đồ nội thất
207  价格  jiàgé  danh  giá cả
208  假  jiǎ  tính  giả
209  坚持  jiānchí  động  kiên trì
210  减肥  jiǎnféi  động  giảm béo
211  减少  jiǎnshǎo  động  giảm bớt
212  建议  jiànyì  danh, động  đề nghị
213  将来  jiānglái  danh  tương lai
214  奖金  jiǎngjīn  danh  tiền thưởng
215  降低  jiàngdī  động  hạ thấp
216  交  jiāo  động  giao, nộp
217  交流  jiāoliú  động  giao lưu
218  交通  jiāotōng  danh  giao thông
219  郊区  jiāoqū  danh  ngoại ô
220  骄傲  jiāo'ào  tính  tự hào, kiêu ngạo
221  饺子  jiǎozi  danh  bánh chảo (sủi cảo)
222  教授  jiàoshòu  danh  giáo sư
223  教育  jiàoyù  danh, động  giáo dục
224  接受  jiēshòu  động  chấp nhận
225  接着  jiēzhe  động  tiếp theo
226  节  jié  lượng  tiết, đốt
227  节约  jiéyuē  động  tiết kiệm
228  结果  jiéguǒ  danh  kết quả
229  解释  jiěshì  động  giải thích
230  尽管  jǐnguǎn  liên  mặc dù
231  紧张  jǐnzhāng  tính  căng thẳng
232  进行  jìnxíng  động  tiến hành
233  禁止  jìnzhǐ  động  cấm
234  京剧  jīngjù  danh  kinh kịch
235  经济  jīngjì  danh  kinh tế
236  经历  jīnglì  danh, động  kinh nghiệm, trải qua
237  经验  jīngyàn  danh  kinh nghiệm
238  精彩  jīngcǎi  tính  đặc sắc
239  景色  jǐngsè  danh  phong cảnh
240  警察  jǐngchá  danh  cảnh sát
241  竞争  jìngzhēng  động  cạnh tranh
242  竟然  jìngrán  phó  lại, thế mà
243  镜子  jìngzi  danh  cái gương
244  究竟  jiūjìng  phó  rốt cuộc
245  举  jǔ  động  giơ
246  举办  jǔbàn  động  tổ chức
247  举行  jǔxíng  động  cử hành
248  拒绝  jùjué  động  từ chối
249  距离  jùlí  danh  khoảng cách
250  聚会  jùhuì  danh, động  tụ tập
251  开玩笑  kāi wánxiào  động  đùa giỡn
252  开心  kāixīn  tính  vui vẻ
253  看法  kànfǎ  danh  cách nhìn, quan điểm
254  考虑  kǎolǜ  động  suy nghĩ, xem xét
255  科学  kēxué  danh  khoóa học
256  棵  kē  lượng  cây
257  咳嗽  késou  động  ho
258  可怜  kělián  tính  đáng thương
259  可是  kěshì  liên  nhưng
260  可惜  kěxī  tính  đáng tiếc
261  客厅  kètīng  danh  phòng khách
262  肯定  kěndìng  phó, tính  chắc chắn
263  空  kōng  tính  trống, không
264  空气  kōngqì  danh  không khí
265  恐怕  kǒngpà  phó  e rằng
266  苦  kǔ  tính  đắng
267  矿泉水  kuàngquánshuǐ  danh  nước khoáng
268  困  kùn  tính  buồn ngủ
269  困难  kùnnan  danh, tính  khó khăn
270  垃圾桶  lājītǒng  danh  thùng rác
271  拉  lā  động  kéo
272  辣  là  tính  cay
273  来不及  láibují  động  không kịp
274  来得及  láidejí  động  kịp
275  来自  láizì  động  đến từ
276  懒  lǎn  tính  lười biếng
277  浪费  làngfèi  động  lãng phí
278  浪漫  làngmàn  tính  lãng mạn
279  老虎  lǎohǔ  danh  con hổ
280  冷静  lěngjìng  tính  bình tĩnh
281  离婚  líhūn  động  ly hôn
282  礼拜天  lǐbàitiān  danh  chủ nhật
283  礼貌  lǐmào  danh  lễ phép
284  理发  lǐfà  động  cắt tóc
285  理解  lǐjiě  động  hiểu
286  理想  lǐxiǎng  danh  lý tưởng
287  力气  lìqi  danh  sức lực
288  厉害  lìhai  tính  lợi hại, dữ dội
289  俩  liǎ  lượng  hai
290  连  lián  giới  ngay cả
291  联系  liánxì  động  liên hệ
292  凉快  liángkuai  tính  mát mẻ
293  零钱  língqián  danh  tiền lẻ
294  另外  lìngwài  đại, liên  ngoài ra
295  留  liú  động  lưu lại
296  流利  liúlì  tính  lưu loát
297  流行  liúxíng  tính  thịnh hành
298  旅行  lǚxíng  động  du lịch
299  律师  lǜshī  danh  luật sư
300  乱  luàn  tính  lộn xộn
301  麻烦  máfan  tính, động  phiền phức
302  马虎  mǎhu  tính  qua loa, cẩu thả
303  满  mǎn  tính  đầy
304  毛  máo  lượng  hào (tiền)
305  毛巾  máojīn  danh  khăn mặt
306  美丽  měilì  tính  xinh đẹp
307  梦  mèng  danh  giấc mơ
308  迷路  mílù  động  lạc đường
309  密码  mìmǎ  danh  mật khẩu
310  免费  miǎnfèi  động  miễn phí
311  秒  miǎo  lượng  giây
312  民族  mínzú  danh  dân tộc
313  母亲  mǔqīn  danh  mẹ
314  目的  mùdì  danh  mục đích
315  耐心  nàixīn  tính, danh  kiên nhẫn
316  难道  nándào  phó  lẽ nào
317  难受  nánshòu  tính  khó chịu
318  内  nèi  danh  trong
319  内容  nèiróng  danh  nội dung
320  能力  nénglì  danh  năng lực
321  年龄  niánlíng  danh  tuổi
322  弄  nòng  động  làm
323  暖和  nuǎnhuo  tính  ấm áp
324  偶尔  ǒu'ěr  phó  thỉnh thoảng
325  排队  páiduì  động  xếp hàng
326  排列  páiliè  động  sắp xếp
327  盘子  pánzi  danh  cái đĩa
328  判断  pànduàn  động  phán đoán
329  胖  pàng  tính  béo
330  批评  pīpíng  động  phê bình
331  皮肤  pífū  danh  da
332  脾气  píqi  danh  tính khí
333  篇  piān  lượng  bài
334  骗  piàn  động  lừa
335  乒乓球  pīngpāngqiú  danh  bóng bàn
336  平时  píngshí  danh  bình thường
337  破  pò  tính  rách, vỡ
338  葡萄  pútao  danh  nho
339  普遍  pǔbiàn  tính  phổ biến
340  其次  qícì  đại  tiếp theo
341  其中  qízhōng  đại  trong số đó
342  起来  qǐlai  động  đứng dậy
343  气候  qìhòu  danh  khí hậu
344  千万  qiānwàn  phó  nhất thiết
345  签证  qiānzhèng  danh  visa
346  敲  qiāo  động  gõ
347  桥  qiáo  danh  cây cầu
348  巧克力  qiǎokèlì  danh  socola
349  亲戚  qīnqi  danh  họ hàng
350  轻  qīng  tính  nhẹ
351  轻松  qīngsōng  tính  nhẹ nhõm
352  情况  qíngkuàng  danh  tình huống
353  请假  qǐngjià  động  xin nghỉ
354  请客  qǐngkè  động  mời khách
355  穷  qióng  tính  nghèo
356  区别  qūbié  danh  sự khác biệt
357  取  qǔ  động  lấy
358  全部  quánbù  danh  toàn bộ
359  缺点  quēdiǎn  danh  khuyết điểm
360  缺少  quēshǎo  động  thiếu sót
361  却  què  phó  lại
362  确实  quèshí  phó  xác thực
363  然而  rán'ér  liên  tuy nhiên
364  热闹  rènao  tính  náo nhiệt
365  任何  rènhé  đại  bất kỳ
366  任务  rènwu  danh  nhiệm vụ
367  扔  rēng  động  ném
368  仍然  réngrán  phó  vẫn
369  日记  rìjì  danh  nhật ký
370  入口  rùkǒu  danh  lối vào
371  散步  sànbù  động  đi dạo
372  森林  sēnlín  danh  rừng rậm
373  沙发  shāfā  danh  ghế sofa
374  伤心  shāngxīn  tính  buồn bã
375  商量  shāngliang  động  thương lượng
376  稍微  shāowēi  phó  hơi chút
377  勺子  sháozi  danh  cái thìa
378  社会  shèhuì  danh  xã hội
379  申请  shēnqǐng  động  xin, đăng ký
380  深  shēn  tính  sâu
381  甚至  shènzhì  liên  thậm chí
382  生活  shēnghuó  danh  cuộc sống
383  生命  shēngmìng  danh  sinh mệnh
384  生意  shēngyi  danh  kinh doanh
385  省  shěng  danh, động  tỉnh, tiết kiệm
386  剩  shèng  động  thừa lại
387  失败  shībài  động  thất bại
388  失望  shīwàng  tính  thất vọng
389  师傅  shīfu  danh  sư phụ, bác thợ
390  十分  shífēn  phó  vô cùng
391  实际  shíjì  tính, danh  thực tế
392  实在  shízài  tính, phó  thực sự
393  使  shǐ  động  khiến
394  使用  shǐyòng  động  sử dụng
395  世纪  shìjì  danh  thế kỷ
396  是否  shìfǒu  phó  có... không
397  适合  shìhé  động  thích hợp
398  适应  shìyìng  động  thích ứng
399  收  shōu  động  thu
400  收入  shōurù  danh  thu nhập
401  收拾  shōushi  động  dọn dẹp
402  首都  shǒudū  danh  thủ đô
403  首先  shǒuxiān  phó  trước tiên
404  受不了  shòubuliǎo  động  không chịu nổi
405  受到  shòudào  động  nhận được
406  售货员  shòuhuòyuán  danh  nhân viên bán hàng
407  输  shū  động  thua
408  熟悉  shúxī  động  quen thuộc
409  数量  shùliàng  danh  số lượng
410  数字  shùzì  danh  chữ số
411  帅  shuài  tính  đẹp trai
412  顺便  shùnbiàn  phó  tiện thể
413  顺利  shùnlì  tính  thuận lợi
414  顺序  shùnxù  danh  thứ tự
415  说明  shuōmíng  động  giải thích
416  硕士  shuòshì  danh  thạc sĩ
417  死  sǐ  động  chết
418  速度  sùdù  danh  tốc độ
419  塑料袋  sùliàodài  danh  túi nilon
420  酸  suān  tính  chua
421  随便  suíbiàn  tính, phó  tùy tiện
422  随着  suízhe  giới  cùng với
423  孙子  sūnzi  danh  cháu trai
424  所有  suǒyǒu  tính  tất cả
425  台  tái  lượng  cái, bệ, đài
426  抬  tái  động  khiêng
427  态度  tàidu  danh  thái độ
428  谈  tán  động  nói chuyện
429  弹钢琴  tán gāngqín  động  đánh đàn piano
430  汤  tāng  danh  canh
431  糖  táng  danh  đường, kẹo
432  躺  tǎng  động  nằm
433  趟  tàng  lượng  chuyến
434  讨论  tǎolùn  động  thảo luận
435  讨厌  tǎoyàn  tính, động  ghét
436  特点  tèdiǎn  danh  đặc điểm
437  提  tí  động  nhắc, nhấc
438  提供  tígōng  động  cung cấp
439  提前  tíqián  động  nói trước, làm trước
440  提醒  tíxǐng  động  nhắc nhở
441  填空  tiánkòng  động  điền vào chỗ trống
442  条件  tiáojiàn  danh  điều kiện
443  停  tíng  động  dừng
444  挺  tǐng  phó  rất
445  通过  tōngguò  giới, động  thông qua
446  通知  tōngzhī  danh, động  thông báo
447  同情  tóngqíng  động  đồng tình
448  推  tuī  động  đẩy
449  推迟  tuīchí  động  hoãn lại
450  脱  tuō  động  cởi
451  袜子  wàzi  danh  tất
452  完全  wánquán  phó, tính  hoàn toàn
453  网球  wǎngqiú  danh  tennis
454  网站  wǎngzhàn  danh  trang web
455  往往  wǎngwǎng  phó  thường hay
456  危险  wēixiǎn  tính  nguy hiểm
457  卫生间  wèishēngjiān  danh  nhà vệ sinh
458  味道  wèidao  danh  mùi vị
459  温度  wēndù  danh  nhiệt độ
460  文章  wénzhāng  danh  bài văn
461  污染  wūrǎn  động, danh  ô nhiễm
462  无  wú  động  không có
463  无聊  wúliáo  tính  vô vị, nhàm chán
464  无论  wúlùn  liên  bất luận
465  误会  wùhuì  động, danh  hiểu lầm
466  西红柿  xīhóngshì  danh  cà chua
467  吸引  xīyǐn  động  thu hút
468  咸  xián  tính  mặn
469  现金  xiànjīn  danh  tiền mặt
470  羡慕  xiànmù  động  ngưỡng mộ
471  相反  xiāngfǎn  tính  trái ngược
472  相同  xiāngtóng  tính  giống nhau
473  香  xiāng  tính  thơm
474  详细  xiángxì  tính  tỉ mỉ, chi tiết
475  响  xiǎng  động, tính  kêu, vang
476  橡皮  xiàngpí  danh  cục tẩy
477  消息  xiāoxi  danh  tin tức
478  小吃  xiǎochī  danh  đồ ăn vặt
479  小伙子  xiǎohuǒzi  danh  chàng trai
480  小说  xiǎoshuō  danh  tiểu thuyết
481  笑话  xiàohua  danh  truyện cười
482  效果  xiàoguǒ  danh  hiệu quả
483  心情  xīnqíng  danh  tâm trạng
484  辛苦  xīnkǔ  tính  vất vả
485  信封  xìnfēng  danh  phong bì
486  信息  xìnxī  danh  thông tin
487  信心  xìnxīn  danh  lòng tin
488  兴奋  xīngfèn  tính  phấn khởi
489  行  xíng  động  được, đi
490  醒  xǐng  động  tỉnh
491  幸福  xìngfú  tính, danh  hạnh phúc
492  性别  xìngbié  danh  giới tính
493  性格  xìnggé  danh  tính cách
494  修  xiū  động  sửa chữa
495  许多  xǔduō  đại  nhiều
496  学期  xuéqī  danh  học kỳ
497  呀  ya  trợ  nha, nhé
498  压力  yālì  danh  áp lực
499  牙膏  yágāo  danh  kem đánh răng
500  亚洲  Yàzhōu  danh  Châu Á
501  严格  yángé  tính  nghiêm khắc
502  严重  yánzhòng  tính  nghiêm trọng
503  研究  yánjiū  động, danh  nghiên cứu
504  盐  yán  danh  muối
505  眼镜  yǎnjìng  danh  kính mắt
506  演出  yǎnchū  động, danh  biểu diễn
507  演员  yǎnyuán  danh  diễn viên
508  阳光  yángguāng  danh  ánh nắng
509  养成  yǎngchéng  động  hình thành
510  样子  yàngzi  danh  dáng vẻ
511  邀请  yāoqǐng  động, danh  mời
512  要是  yàoshi  liên  nếu như
513  钥匙  yàoshi  danh  chìa khóa
514  也许  yěxǔ  phó  có lẽ
515  叶子  yèzi  danh  lá cây
516  页  yè  lượng  trang
517  一切  yíqiè  đại  tất cả
518  以  yǐ  giới  lấy, dùng
519  以为  yǐwéi  động  cho rằng
520  艺术  yìshù  danh  nghệ thuật
521  意见  yìjiàn  danh  ý kiến
522  因此  yīncǐ  liên  do đó
523  引起  yǐnqǐ  động  gây ra
524  印象  yìnxiàng  danh  ấn tượng
525  赢  yíng  động  thắng
526  应聘  yìngpìn  động  ứng tuyển
527  永远  yǒngyuǎn  phó  mãi mãi
528  勇敢  yǒnggǎn  tính  dũng cảm
529  优点  yōudiǎn  danh  ưu điểm
530  优秀  yōuxiù  tính  xuất sắc
531  幽默  yōumò  tính  hài hước
532  尤其  yóuqí  phó  đặc biệt là
533  由  yóu  giới  do, bởi
534  由于  yóuyú  liên  bởi vì
535  邮局  yóujú  danh  bưu điện
536  友好  yǒuhǎo  tính  hữu nghị
537  友谊  yǒuyì  danh  tình bạn
538  有趣  yǒuqù  tính  thú vị
539  于是  yúshì  liên  thế là
540  愉快  yúkuài  tính  vui vẻ
541  与  yǔ  giới, liên  với, cùng
542  羽毛球  yǔmáoqiú  danh  cầu lông
543  语法  yǔfǎ  danh  ngữ pháp
544  语言  yǔyán  danh  ngôn ngữ
545  预习  yùxí  động  chuẩn bị bài
546  原来  yuánlái  tính, phó  vốn dĩ
547  原谅  yuánliàng  động  tha thứ
548  原因  yuányīn  danh  nguyên nhân
549  约会  yuēhuì  động, danh  hẹn hò
550  阅读  yuèdú  động  đọc
551  云  yún  danh  mây
552  允许  yǔnxǔ  động  cho phép
553  杂志  zázhì  danh  tạp chí
554  咱们  zánmen  đại  chúng ta
555  暂时  zànshí  tính, phó  tạm thời
556  脏  zāng  tính  bẩn
557  责任  zérèn  danh  trách nhiệm
558  增加  zēngjiā  động  tăng thêm
559  占  zhàn  động  chiếm
560  照  zhào  động  soi, chụp
561  真正  zhēnzhèng  tính  chân chính
562  整理  zhěnglǐ  động  chỉnh lý, thu dọn
563  正常  zhèngcháng  tính  bình thường
564  正好  zhènghǎo  tính, phó  vừa vặn
565  正确  zhèngquè  tính  chính xác
566  正式  zhèngshì  tính  chính thức
567  证明  zhèngmíng  động, danh  chứng minh
568  之  zhī  trợ  của (giống 的)
569  支持  zhīchí  động  ủng hộ
570  知识  zhīshi  danh  kiến thức
571  直接  zhíjiē  tính  trực tiếp
572  值得  zhídé  động  xứng đáng
573  职业  zhíyè  danh  nghề nghiệp
574  植物  zhíwù  danh  thực vật
575  只好  zhǐhǎo  phó  đành phải
576  只要  zhǐyào  liên  chỉ cần
577  指  zhǐ  động  chỉ
578  至少  zhìshǎo  phó  chí ít
579  质量  zhìliàng  danh  chất lượng
580  重  zhòng  tính  nặng
581  重点  zhòngdiǎn  danh  trọng điểm
582  重视  zhòngshì  động  coi trọng
583  周围  zhōuwéi  danh  xung quanh
584  主意  zhǔyi  danh  chủ ý, ý kiến
585  祝贺  zhùhè  động  chúc mừng
586  著名  zhùmíng  tính  nổi tiếng
587  专门  zhuānmén  tính, phó  chuyên môn
588  专业  zhuānyè  danh  chuyên ngành
589  转  zhuǎn  động  chuyển, rẽ
590  赚  zhuàn  động  kiếm (tiền)
591  准确  zhǔnquè  tính  chuẩn xác
592  准时  zhǔnshí  tính  đúng giờ
593  仔细  zǐxì  tính  tỉ mỉ
594  自然  zìrán  danh, tính  tự nhiên
595  自信  zìxìn  tính  tự tin
596  总结  zǒngjié  động  tổng kết
597  租  zū  động  thuê
598  最好  zuìhǎo  phó  tốt nhất
599  尊重  zūnzhòng  động  tôn trọng
600  座位  zuòwèi  danh  chỗ ngồi
        ` // Bạn dán tiếp HSK4 vào đây
    },
    "hsk5": {
        title: "HSK5 Khóa cao cấp",
        wordsPerList: 30,
        data: `
1  哎  āi  thán  ôi, chao
2  唉  ài  thán  ừ, vâng
3  爱护  àihù  động  bảo vệ, yêu quý
4  爱惜  àixī  động  trân trọng
5  爱心  àixīn  danh  lòng nhân ái
6  安慰  ānwèi  động  an ủi
7  安装  ānzhuāng  động  lắp đặt
8  岸  àn  danh  bờ
9  暗  àn  tính  tối
10  熬夜  áoyè  động  thức khuya
11  把握  bǎwò  động, danh  nắm bắt, phần chắc
12  摆  bǎi  động  bày, đặt
13  办理  bànlǐ  động  xử lý, giải quyết
14  傍晚  bàngwǎn  danh  chạng vạng, xế chiều
15  包裹  bāoguǒ  danh  bưu kiện
16  包含  bāohán  động  bao gồm
17  包括  bāokuò  động  bao gồm
18  薄  báo  tính  mỏng
19  宝贝  bǎobèi  danh  bảo bối
20  宝贵  bǎoguì  tính  quý giá
21  保持  bǎochí  động  du duy trì
22  保存  bǎocún  động  bảo tồn, lưu giữ
23  保留  bǎoliú  động  giữ lại
24  保险  bǎoxiǎn  danh, tính  bảo hiểm
25  报到  bàodào  động  báo danh
26  报道  bàodào  động, danh  đưa tin, bản tin
27  报告  bàogào  động, danh  báo cáo
28  报社  bàoshè  danh  tòa soạn
29  抱怨  bàoyuàn  động  oán trách
30  悲观  bēiguān  tính  bi quan
31  背  bèi  danh, động  lưng, cõng
32  背景  běijǐng  danh  bối cảnh
33  被子  běizi  danh  cái chăn
34  本科  běnkē  danh  đại học
35  本领  běnlǐng  danh  bản lĩnh
36  本质  běnzhì  danh  bản chất
37  比例  bǐlì  danh  tỷ lệ
38  彼此  bǐcǐ  đại  lẫn nhau
39  必然  bìrán  tính, phó  tất nhiên
40  必要  bìyào  tính  cần thiết
41  毕竟  bìjìng  phó  suy cho cùng
42  避免  bìmiǎn  động  tránh
43  编辑  biānjí  động, danh  biên tập
44  鞭炮  biānpào  danh  pháo nổ
45  便  biàn  phó  liền, bèn
46  辩论  biànlùn  động  tranh luận
47  标点  biāodiǎn  danh  dấu câu
48  标志  biāozhì  danh, động  biển báo, đánh dấu
49  表达  biǎodá  động  biểu đạt
50  表面  biǎomiàn  danh  bề mặt
51  表明  biǎomíng  động  tỏ rõ
52  表情  biǎoqíng  danh  biểu cảm
53  表现  biǎoxiàn  động, danh  thể hiện
54  冰激凌  bīngjīlíng  danh  kem
55  病毒  bìngdú  danh  virus
56  玻璃  bōli  danh  kính, thủy tinh
57  播放  bōfàng  động  phát sóng
58  脖子  bózi  danh  cái cổ
59  博物馆  bówùguǎn  danh  bảo tàng
60  补充  bǔchōng  động  bổ sung
61  不安  bù'ān  tính  bất an
62  不得了  bùdéliǎo  tính  vô cùng
63  不断  búduàn  phó  không ngừng
64  不见得  bújiàndé  phó  chưa chắc
65  不耐烦  búnàifán  tính  mất kiên nhẫn
66  不然  bùrán  liên  nếu không thì
67  不如  bùrú  động  không bằng
68  不要紧  búyàojǐn  cụm  không sao
69  不足  bùzú  tính, động  không đủ
70  布  bù  danh  vải
71  步骤  bùzhòu  danh  bước, trình tự
72  部门  bùmén  danh  bộ phận
73  财产  cáichǎn  danh  tài sản
74  采访  cǎifǎng  động  phỏng vấn
75  采取  cǎiqǔ  động  áp dụng
76  彩虹  cǎihóng  danh  cầu vồng
77  踩  cǎi  động  giẫm, đạp
78  参考  cānkǎo  động  tham khảo
79  参与  cānyù  động  tham dự
80  惭愧  cánkuì  tính  xấu hổ
81  操场  cāochǎng  danh  sân vận động
82  操心  cāoxīn  động  bận tâm
83  册  cè  lượng  cuốn, tập
84  测验  cèyàn  động, danh  kiểm tra
85  曾经  céngjīng  phó  từng, đã từng
86  叉子  chāzi  danh  cái nĩa
87  差距  chājù  danh  khoảng cách
88  插  chā  động  cắm
89  拆  chāi  động  tháo, dỡ
90  产品  chǎnpǐn  danh  sản phẩm
91  产生  chǎnshēng  động  nảy sinh
92  长途  chángtú  danh  đường dài
93  常识  chángshí  danh  kiến thức chung
94  抄  chāo  động  chép
95  超级  chāojí  tính  siêu cấp
96  朝  cháo  giới, động  hướng về
97  潮湿  cháoshī  tính  ẩm ướt
98  吵架  chǎojià  động  cãi nhau
99  炒  chǎo  động  xào
100  车库  chēkù  danh  gara
101  车厢  chēxiāng  danh  toa xe
102  彻底  chèdǐ  tính  triệt để
103  沉默  chénmò  tính  trầm mặc
104  趁  chèn  giới  nhân lúc
105  称  chēng  động  gọi, xưng
106  称呼  chēnghu  danh, động  xưng hô
107  称赞  chēngzàn  động  khen ngợi
108  成分  chéngfèn  danh  thành phần
109  程度  chéngdù  danh  mức độ
110  诚恳  chéngkěn  tính  thành khẩn
111  承担  chéngdān  động  gánh vác
112  承认  chéngrèn  động  thừa nhận
113  承受  chéngshòu  động  chịu đựng
114  乘  chéng  động  nhân, đi (xe)
115  成立  chénglì  động  thành lập
116  成熟  chéngshú  tính  trưởng thành, chín
117  成语  chéngyǔ  danh  thành ngữ
118  成长  chéngzhǎng  động  trưởng thành
119  吃亏  chīkuī  động  chịu thiệt
120  持续  chíxù  động  kéo dài
121  池子  chízi  danh  cái ao
122  尺子  chǐzi  danh  thước kẻ
123  翅膀  chìbǎng  danh  cánh
124  冲  chōng  động  xông, pha
125  充电器  chōngdiànqì  danh  cục sạc
126  充分  chōngfèn  tính  đầy đủ
127  充满  chōngmǎn  động  tràn đầy
128  重复  chóngfù  động  lặp lại
129  宠物  chǒngwù  danh  thú cưng
130  抽屉  chōuti  danh  ngăn kéo
131  抽象  chōuxiàng  tính  trừu tượng
132  丑  chǒu  tính  xấu (ngoại hình)
133  臭  chòu  tính  hôi, thối
134  出版  chūbǎn  động  xuất bản
135  出口  chūkǒu  danh, động  lối ra, xuất khẩu
136  出色  chūsè  tính  xuất sắc
137  出席  chūxí  động  tham dự
138  初级  chūjí  tính  sơ cấp
139  除  chú  giới  trừ
140  除非  chúfēi  liên  trừ phi
141  除夕  chúxī  danh  giao thừa
142  处理  chǔlǐ  động  xử lý
143  穿过  chuānguò  động  đi qua
144  传染  chuánrǎn  động  truyền nhiễm
145  传说  chuánshuō  danh  truyền thuyết
146  传统  chuántǒng  danh, tính  truyền thống
147  窗帘  chuānglián  danh  rèm cửa
148  闯  chuǎng  động  xông vào
149  创造  chuàngzào  động  sáng tạo
150  吹  chuī  động  thổi
151  词汇  cíhuì  danh  từ vựng
152  辞职  cízhí  động  từ chức
153  此外  cǐwài  liên  ngoài ra
154  次要  cìyào  tính  thứ yếu
155  刺激  cìjī  động, danh  kích thích
156  匆忙  cōngmáng  tính  vội vã
157  从此  cóngcǐ  phó  từ đó
158  从而  cóng'ér  liên  do đó, từ đó
159  从前  cóngqián  danh  trước kia
160  从事  cóngshì  động  tham gia, dấn thân vào
161  粗糙  cūcāo  tính  thô ráp
162  促进  cùjìn  động  thúc đẩy
163  促使  cùshǐ  động  khiến cho
164  醋  cù  danh  giấm
165  催  cuī  động  hối thúc, giục
166  存在  cúnzài  động  tồn tại
167  措施  cuòshī  danh  biện pháp
168  答应  dāying  động  đồng ý, trả lời
169  达到  dádào  động  đạt được
170  打工  dǎgōng  động  làm thuê
171  打交道  dǎ jiāodào  động  giao tiếp, qua lại
172  打喷嚏  dǎ pēntì  động  hắt hơi
173  打听  dǎting  động  dò hỏi
174  大方  dàfang  tính  hào phóng
175  大厦  dàshà  danh  tòa nhà lớn
176  大象  dàxiàng  danh  con voi
177  大型  dàxíng  tính  cỡ lớn
178  呆  dāi  động, tính  ở lại, ngây người
179  代表  dàibiǎo  động, danh  đại diện
180  代替  dàitì  động  thay thế
181  贷款  dàikuǎn  danh, động  khoản vay, vay tiền
182  待遇  dàiyù  danh  đãi ngộ
183  担任  dānrèn  động  đảm nhiệm
184  单纯  dānchún  tính  đơn thuần
185  单调  dāndiào  tính  đơn điệu
186  单独  dāndú  phó  đơn độc, một mình
187  单位  dānwèi  danh  đơn vị
188  单元  dānyuán  danh  bài, đơn vị
189  耽误  dānwu  động  làm lỡ, chậm trễ
190  胆小鬼  dǎnxiǎoguǐ  danh  kẻ nhát gan
191  淡  dàn  tính  nhạt
192  当地  dāngdì  danh  địa phương
193  当心  dāngxīn  động  cẩn thận
194  挡  dǎng  động  cản, chắn
195  导演  dǎoyǎn  danh, động  đạo diễn
196  导致  dǎozhì  động  dẫn đến
197  岛  dǎo  danh  hòn đảo
198  倒霉  dǎoméi  tính  xui xẻo
199  到达  dàodá  động  đến nơi
200  道德  dàodé  danh  đạo đức
201  道理  dàolǐ  danh  đạo lý
202  登记  dēngjī  động  đăng ký
203  等待  děngdài  động  chờ đợi
204  等于  děngyú  động  bằng
205  滴  dī  lượng, động  giọt, nhỏ giọt
206  的确  díquè  phó  đích thực, quả thật
207  敌人  dírén  danh  kẻ thù
208  地道  dìdào  tính  chính cống
209  地理  dìlǐ  danh  địa lý
210  地区  dìqū  danh  khu vực
211  地毯  dìtǎn  danh  thảm
212  地位  dìwèi  danh  địa vị
213  地震  dìzhèn  danh  động đất
214  递  dì  động  đưa, chuyển
215  点心  diǎnxin  danh  điểm tâm
216  电池  diànchí  danh  pin
217  电台  diàntái  danh  đài phát thanh
218  钓  diào  động  câu cá
219  顶  dǐng  lượng, động  đỉnh, đội
220  动画片  dònghuàpiàn  danh  phim hoạt hình
221  冻  dòng  động  đóng băng, lạnh
222  洞  dòng  danh  cái lỗ, hang
223  豆腐  dòufu  danh  đậu hũ
224  逗  dòu  động  trêu chọc
225  独立  dúlì  tính  độc lập
226  独特  dútè  tính  độc đáo
227  度过  dùguò  động  trải qua
228  对比  duìbǐ  động, danh  so sánh
229  对待  duìdài  động  đối xử
230  对手  duìshǒu  danh  đối thủ
231  对象  duìxiàng  danh  đối tượng
232  兑换  duìhuàn  động  đổi (tiền)
233  吨  dūn  lượng  tấn
234  蹲  dūn  động  ngồi xổm
235  多亏  duōkuī  phó  may mắn, nhờ có
236  多余  duōyú  tính  dư thừa
237  躲藏  duǒcáng  động  lẩn trốn
238  恶劣  èliè  tính  tồi tệ
239  耳环  ěrhuán  danh  khuyên tai
240  发表  fābiǎo  động  phát biểu
241  发愁  fāchóu  động  lo lắng
242  发达  fādá  tính  phát triển
243  发抖  fādǒu  động  run rẩy
244  发挥  fāhuī  động  phát huy
245  发明  fāmíng  động, danh  phát minh
246  发票  fāpiào  danh  hóa đơn
247  发言  fāyán  động  phát biểu
248  罚款  fákuǎn  động, danh  phạt tiền
249  法院  fǎyuàn  danh  tòa án
250  翻  fān  động  lật
251  繁荣  fánróng  tính  phồn vinh
252  反而  fǎn'ér  phó  trái lại
253  反复  fǎnfù  phó  lặp đi lặp lại
254  反应  fǎnyìng  danh, động  phản ứng
255  反映  fǎnyìng  động  phản ánh
256  反正  fǎnzhèng  phó  dù sao cũng
257  范围  fànwéi  danh  phạm vi
258  方  fāng  danh  vuông, phương hướng
259  方案  fāng'àn  danh  phương án
260  方式  fāngshì  danh  phương thức
261  妨碍  fáng'ài  động  cản trở
262  仿佛  fǎngfú  phó  dường như
263  非  fēi  phó  không, phi
264  肥皂  féizào  danh  xà phòng
265  废话  fèihuà  danh  lời nhảm nhí
266  分别  fēnbié  phó, động  phân biệt, lần lượt
267  分布  fēnbù  động  phân bố
268  分配  fēnpèi  động  phân phối
269  分手  fēnshǒu  động  chia tay
270  分析  fēnxī  động  phân tích
271  纷纷  fēnfēn  phó  tới tấp
272  奋斗  fèndòu  động  phấn đấu
273  风格  fēnggé  danh  phong cách
274  风景  fēngjǐng  danh  phong cảnh
275  风俗  fēngsú  danh  phong tục
276  风险  fēngxiǎn  danh  rủi ro
277  疯狂  fēngkuáng  tính  điên cuồng
278  讽刺  fěngcì  động  châm biếm
279  否定  fǒudìng  động  phủ định
280  否认  fǒurèn  động  phủ nhận
281  扶  fú  động  dìu, đỡ
282  服装  fúzhuāng  danh  trang phục
283  辅导  fǔdǎo  động  phụ đạo
284  妇女  fùnǚ  danh  phụ nữ
285  复制  fùzhì  động  sao chép
286  改革  gǎigé  động, danh  cải cách
287  改进  gǎijìn  động  cải tiến
288  改善  gǎishàn  động  cải thiện
289  改正  gǎizhèng  động  sửa chữa
290  盖  gài  động  đậy, xây
291  概括  gàikuò  động  khái quát
292  概念  gàiniàn  danh  khái niệm
293  干脆  gāncuì  tính, phó  dứt khoát
294  干燥  gānzào  tính  khô hanh
295  赶紧  gǎnjǐn  phó  vội vã
296  赶快  gǎnkuài  phó  mau chóng
297  感激  gǎnjī  động  cảm kích
298  感受  gǎnshòu  danh, động  cảm nhận
299  感想  gǎnxiǎng  danh  cảm nghĩ
300  干活儿  gàn huór  động  làm việc
301  钢铁  gāngtiě  danh  sắt thép
302  高档  gāodàng  tính  cao cấp
303  高速公路  gāosù gōnglù  danh  đường cao tốc
304  搞  gǎo  động  làm, tiến hành
305  告别  gàobié  động  tạm biệt
306  胳膊  gēbo  danh  cánh tay
307  鸽子  gēzi  danh  chim bồ câu
308  隔壁  gébì  danh  hàng xóm, sát vách
309  革命  gémìng  danh  cách mạng
310  格外  géwài  phó  đặc biệt
311  个别  gèbié  tính  cá biệt, riêng biệt
312  个人  gèrén  danh  cá nhân
313  个性  gèxìng  danh  cá tính
314  各自  gèzì  đại  mỗi người, mỗi cái
315  根  gēn  lượng  rễ, cái, sợi
316  根本  gēnběn  danh, phó  căn bản, hoàn toàn
317  工厂  gōngchǎng  danh  nhà máy
318  工程师  gōngchéngshī  danh  kỹ sư
319  工具  gōngjù  danh  công cụ
320  工人  gōngrén  danh  công nhân
321  工业  gōngyè  danh  công nghiệp
322  公布  gōngbù  động  công bố
323  公开  gōngkāi  tính, động  công khai
324  公平  gōngpíng  tính  công bằng
325  公寓  gōngyù  danh  chung cư
326  公元  gōngyuán  danh  công nguyên
327  公主  gōngzhǔ  danh  công chúa
328  贡献  gòngxiàn  động, danh  cống hiến
329  沟通  gōutōng  động  giao tiếp, khơi thông
330  构成  gòuchéng  động  cấu thành
331  姑姑  gūgu  danh  cô (em gái bố)
332  姑娘  gūniang  danh  cô gái
333  古代  gǔdài  danh  cổ đại
334  古典  gǔdiǎn  tính  cổ điển
335  股票  gǔpiào  danh  cổ phiếu
336  骨头  gǔtou  danh  xương
337  鼓舞  gǔwǔ  động  cổ vũ
338  鼓掌  gǔzhǎng  động  vỗ tay
339  固定  gùdìng  tính, động  cố định
340  挂号  guàhào  động  lấy số (khám bệnh)
341  乖  guāi  tính  ngoan
342  拐弯  guǎiwān  động  rẽ
343  怪不得  guàibude  phó  thảo nào
344  官  guān  danh  quan chức
345  关闭  guānbì  động  đóng cửa
346  观察  guānchá  động  quan sát
347  观点  guāndiǎn  danh  quan điểm
348  观念  guānniàn  danh  quan niệm
349  管子  guǎnzi  danh  ống
350  冠军  guànjūn  danh  quán quân
351  光滑  guānghuá  tính  nhẵn bóng
352  临盘  guāngpán  danh  đĩa CD (đính chính chuẩn pinyin: guāngpán - 光盘)
353  广场  guǎngchǎng  danh  quảng trường
354  广大  guǎngdà  tính  rộng lớn
355  广泛  guǎngfàn  tính  rộng rãi
356  规矩  guīju  danh  quy củ
357  规律  guīlǜ  danh  quy luật
358  规模  guīmó  danh  quy mô
359  规则  guīzé  danh  quy tắc
360  柜台  guìtái  danh  quầy hàng
361  滚  gǔn  động  lăn, cút
362  锅  guō  danh  cái nồi
363  国庆节  Guóqìng Jié  danh  Quốc khánh
364  国王  guówáng  danh  quốc vương
365  果然  guǒrán  phó  quả nhiên
366  果实  guǒshí  danh  quả (nghĩa bóng và đen)
367  过分  guòfèn  tính  quá đáng
368  过敏  guòmǐn  động  dị ứng
369  过期  guòqī  động  quá hạn
370  哈  hā  thán  ha (tiếng cười)
371  海关  hǎiguān  danh  hải quan
372  海鲜  hǎixiān  danh  hải sản
373  喊  hǎn  động  kêu, hét
374  行业  hángyè  danh  ngành nghề
375  豪华  háohuá  tính  hào hoa, sang trọng
376  好客  hàokè  tính  hiếu khách
377  好奇  hàoqí  tính  hiếu kỳ, tò mò
378  合法  héfǎ  tính  hợp pháp
379  合理  hélǐ  tính  hợp lý
380  合同  hétong  danh  hợp đồng
381  合影  héyǐng  động, danh  chụp ảnh chung
382  合作  hézuò  động  hợp tác
383  何必  hébì  phó  hà tất
384  何况  hékuàng  liên  huống hồ
385  和平  hépíng  danh, tính  hòa bình
386  核心  héxīn  danh  cốt lõi
387  恨  hèn  động  hận, ghét
388  猴子  hóuzi  danh  con khỉ
389  后背  hòubèi  danh  sau lưng
390  后果  hòuguǒ  danh  hậu quả
391  呼吸  hūxī  động  hô hấp
392  忽然  hūrán  phó  đột nhiên
393  忽视  hūshì  động  bỏ qua, phớt lờ
394  胡说  húshuō  động  nói bậy
395  胡同  hútòng  danh  ngõ, hẻm
396  壶  hú  danh  cái ấm
397  蝴蝶  húdié  danh  bươm bướm
398  糊涂  hútu  tính  hồ đồ
399  花生  huāshēng  danh  đậu phộng
400  划  huá  động  chèo (thuyền), rạch
401  华裔  huáyì  danh  người gốc Hoa
402  滑  huá  tính, động  trơn, trượt
403  化学  huàxué  danh  hóa học
404  话题  huàtí  danh  chủ đề
405  怀念  huáiniàn  động  nhớ nhung
406  怀孕  huáiyùn  động  mang thai
407  缓解  huǎnjiě  động  xoa dịu
408  幻想  huànxiǎng  động, danh  ảo tưởng
409  慌张  huāngzhāng  tính  hoang mang, luống cuống
410  黄金  huángjīn  danh  hoàng kim, vàng
411  灰  huī  danh, tính  tro, màu xám
412  灰尘  huīchén  danh  bụi bặm
413  灰心  huīxīn  tính  nản lòng
414  挥  huī  động  vẫy
415  恢复  huīfù  động  khôi phục
416  汇率  huìlǜ  danh  tỷ giá hối đoái
417  婚礼  hūnlǐ  danh  hôn lễ
418  婚姻  hūnyīn  danh  hôn nhân
419  活跃  huóyuè  tính  hoạt bát, sôi nổi
420  火柴  huǒchái  danh  diêm
421  伙伴  huǒbàn  danh  đối tác, đồng bọn
422  或许  huòxǔ  phó  có lẽ
423  机器  jīqì  danh  máy móc
424  肌肉  jīròu  danh  cơ bắp
425  基本  jīběn  tính  cơ bản
426  激烈  jīliè  tính  kịch liệt
427  及格  jígé  động  thi đỗ, qua môn
428  极其  jíqí  phó  vô cùng
429  急忙  jímáng  phó  vội vàng
430  急诊  jízhěn  danh  cấp cứu
431  集合  jíhé  động  tập hợp
432  集体  jítǐ  danh  tập thể
433  集中  jízhōng  động  tập trung
434  计算  jìsuàn  động  tính toán
435  记录  jìlù  động, danh  ghi chép
436  记忆  jìyì  danh  ký ức
437  纪录  jìlù  danh  kỷ lục
438  纪律  jìlǜ  danh  kỷ luật
439  纪念  jìniàn  động, danh  kỷ niệm
440  系领带  jì lǐngdài  động  thắt cà vạt
441  寂寞  jìmò  tính  cô đơn
442  夹子  jiāzi  danh  cái kẹp
443  家庭  jiātíng  danh  gia đình
444  家务  jiāwù  danh  việc nhà
445  家乡  jiāxiāng  danh  quê hương
446  嘉宾  jiābīn  danh  khách mời
447  甲  jiǎ  danh  giáp, vị trí số 1
448  假如  jiǎrú  liên  giả sử
449  假设  jiǎshè  động, danh  giả thiết
450  假装  jiǎzhuāng  động  giả vờ
451  价值  jiàzhí  danh  giá trị
452  驾驶  jiàshǐ  động  lái xe
453  嫁  jià  động  gả
454  坚决  jiānjué  tính  kiên quyết
455  坚强  jiānqiáng  tính  kiên cường
456  肩膀  jiānbǎng  danh  bờ vai
457  艰巨  jiānjù  tính  gian nan
458  艰苦  jiānkǔ  tính  gian khổ
459  兼职  jiānzhí  động, danh  làm thêm, bán thời gian
460  捡  jiǎn  động  nhặt
461  剪刀  jiǎndāo  danh  cái kéo
462  简历  jiǎnlì  danh  sơ yếu lý lịch
463  简直  jiǎnzhí  phó  quả thực, cứ như
464  建立  jiànlì  động  xây dựng
465  建设  jiànshè  động, danh  kiến thiết, xây dựng
466  建筑  jiànzhù  danh  kiến trúc
467  健身  jiànshēn  động  tập thể hình
468  键盘  jiànpán  danh  bàn phím
469  讲究  jiǎngjiu  động, tính  coi trọng, chú ý
470  讲座  jiǎngzuò  danh  bài giảng
471  酱油  jiàngyóu  danh  xì dầu
472  交换  jiāohuàn  động  trao đổi
473  交际  jiāojì  động  giao tiếp
474  交往  jiāowǎng  động  qua lại
475  浇  jiāo  động  tưới
476  胶水  jiāoshuǐ  danh  keo dán
477  角度  jiǎodù  danh  góc độ
478  狡猾  jiǎohuá  tính  xảo quyệt
479  教材  jiàocái  danh  giáo trình
480  教练  jiàoliàn  danh  huấn luyện viên
481  教训  jiàoxun  danh, động  bài học, dạy dỗ
482  阶段  jiēduàn  danh  giai đoạn
483  结实  jiēshi  tính  chắc chắn
484  接触  jiēchù  động  tiếp xúc
485  接待  jiēdài  động  tiếp đãi
486  接近  jiējìn  động  tiếp cận
487  节省  jiéshěng  động  tiết kiệm
488  结构  jiégòu  danh  cấu trúc
489  结合  jiéhé  động  kết hợp
490  结论  jiélùn  danh  kết luận
491  结账  jiézhàng  động  thanh toán
492  戒  jiè  động  cai, bỏ
493  戒指  jièzhi  danh  nhẫn
494  届  jiè  lượng  khóa, kỳ
495  借口  jièkǒu  danh  cớ, viện cớ
496  金属  jīnshǔ  danh  kim loại
497  紧  jǐn  tính  chặt
498  紧急  jǐnjí  tính  khẩn cấp
499  谨慎  jǐnshèn  tính  cẩn thận
500  进步  jìnbù  động  tiến bộ
501  进口  jìnkǒu  động  nhập khẩu
502  近代  jìndài  danh  cận đại
503  尽力  jìnlì  động  cố gắng hết sức
504  尽量  jǐnliàng  phó  cố gắng
505  精力  jīnglì  danh  tinh lực
506  精神  jīngshén  danh  tinh thần
507  经典  jīngdiǎn  tính, danh  kinh điển
508  经商  jīngshāng  động  kinh doanh
509  经营  jīngyíng  động  kinh doanh
510  酒吧  jiǔbā  danh  quán bar
511  救  jiù  động  cứu
512  救护车  jiùhùchē  danh  xe cứu thương
513  舅舅  jiùjiu  danh  cậu (anh/em trai mẹ)
514  居然  jūrán  phó  lại, lại có thể
515  桔子  júzi  danh  quả quýt
516  巨大  jùdà  tính  to lớn
517  具备  jùbèi  động  có đủ
518  具体  jùtǐ  tính  cụ thể
519  俱乐部  jùlèbù  danh  câu lạc bộ
520  据说  jùshuō  động  nghe nói
521  捐  juān  động  quyên góp
522  卷  juǎn  động, lượng  cuộn
523  决赛  juésài  danh  chung kết
524  决心  juéxīn  danh, động  quyết tâm
525  绝对  juéduì  phó, tính  tuyệt đối
526  角色  juésè  danh  vai diễn
527  军事  jūnshì  danh  quân sự
528  均匀  jūnyún  tính  đồng đều
529  卡车  kǎchē  danh  xe tải
530  开发  kāifā  động  khai thác, phát triển
531  开放  kāifàng  động  mở cửa
532  开幕式  kāimùshì  danh  lễ khai mạc
533  开水  kāishuǐ  danh  nước sôi
534  砍  kǎn  động  chặt, đốn
535  看不起  kànbuqǐ  động  khinh thường
536  看望  kànwàng  động  thăm hỏi
537  靠  kào  động  dựa vào
538  颗  kē  lượng  hạt, viên
539  可见  kějiàn  liên  có thể thấy
540  可靠  kěkào  tính  đáng tin cậy
541  可怕  kěpà  tính  đáng sợ
542  克  kè  lượng  gram
543  克服  kèfú  động  khắc phục
544  刻苦  kèkǔ  tính  chịu khó
545  客观  kèguān  tính  khách quan
546  课程  kèchéng  danh  khóa học
547  空间  kōngjiān  danh  không gian
548  空闲  kòngxián  tính  rảnh rỗi
549  控制  kòngzhì  động  kiểm soát
550  口味  kǒuwèi  danh  khẩu vị
551  夸  kuā  động  khen
552  会计  kuàijì  danh  kế toán
553  矿泉水  kuàngquánshuǐ  danh  nước khoáng (Lưu ý: từ này cũng hay gặp ở HSK4)
554  扩大  kuòdà  động  mở rộng
555  辣椒  làjiāo  danh  ớt
556  拦  lán  động  cản lại
557  烂  làn  tính  nát, hỏng
558  朗读  lǎngdú  động  đọc to
559  劳动  láodòng  động, danh  lao động
560  劳驾  láojià  động  làm phiền
561  老百姓  lǎobǎixìng  danh  dân thường
562  老板  lǎobǎn  danh  ông chủ
563  老实  lǎoshi  tính  thật thà
564  老鼠  lǎoshǔ  danh  con chuột
565  姥姥  lǎolao  danh  bà ngoại
566  乐观  lèguān  tính  lạc quan
567  雷  léi  danh  sấm
568  类型  lèixíng  danh  loại hình
569  冷淡  lěngdàn  tính  lạnh nhạt
570  厘米  límǐ  lượng  centimet
571  离婚  líhūn  động  ly hôn (Lưu ý: từ này cũng hay xuất hiện ở level 4)
572  梨  lí  danh  quả lê
573  理论  lǐlùn  danh  lý luận
574  理由  lǐyóu  danh  lý do
575  力量  lìliàng  danh  sức mạnh
576  立即  lìjí  phó  ngay lập tức
577  立刻  lìkè  phó  ngay lập tức
578  利润  lìrùn  danh  lợi nhuận
579  利息  lìxī  danh  lãi suất
580  利益  lìyì  danh  lợi ích
581  利用  lìyòng  động  lợi dụng
582  连忙  liánmáng  phó  vội vàng
583  连续  liánxù  phó  liên tục
584  联合  liánhé  động  liên hiệp, kết hợp
585  恋爱  liàn'ài  động  yêu đương
586  良好  liánghǎo  tính  tốt đẹp
587  粮食  liángshi  danh  lương thực
588  亮  liàng  tính  sáng
589  了不起  liǎobuqǐ  tính  tài giỏi
590  列车  lièchē  danh  đoàn tàu
591  临时  línshí  tính, phó  tạm thời
592  灵活  línghuó  tính  linh hoạt
593  铃  líng  danh  cái chuông
594  零件  língjiàn  danh  linh kiện
595  零食  língshí  danh  đồ ăn vặt
596  领导  lǐngdǎo  danh, động  lãnh đạo
597  领域  lǐngyù  danh  lĩnh vực
598  浏览  liúlǎn  động  xem lướt, duyệt
599  流传  liúchuán  động  lưu truyền
600  流泪  liúlèi  động  chảy nước mắt
601  龙  lóng  danh  con rồng
602  漏  lòu  động  lọt, rò rỉ
603  陆地  lùdì  danh  lục địa
604  陆续  lùxù  phó  lần lượt
605  录取  lùqǔ  động  nhận vào, trúng tuyển
606  录音  lùyīn  động, danh  ghi âm
607  轮流  lúnliú  phó  luân phiên
608  论文  lùnwén  danh  luận văn
609  逻辑  luóji  danh  logic
610  落后  luòhòu  tính, động  lạc hậu
611  骂  mà  động  chửi, mắng
612  麦克风  màikèfēng  danh  micro
613  馒头  mántou  danh  bánh bao chay
614  满足  mǎnzú  động  thỏa mãn
615  毛病  máobìng  danh  tật xấu, lỗi
616  矛盾  máodùn  danh, tính  mâu thuẫn
617  冒险  màoxiǎn  động  mạo hiểm
618  贸易  màoyì  danh  thương mại
619  眉毛  méimao  danh  lông mày
620  煤炭  méitàn  danh  than đá
621  美术  měishù  danh  mỹ thuật
622  魅力  mèilì  danh  sức hấp dẫn
623  迷路  mílù  động  lạc đường
624  谜语  míyǔ  danh  câu đố
625  蜜蜂  mìfēng  danh  con ong
626  秘密  mìmì  danh, tính  bí mật
627  密切  mìqiè  tính  mật thiết
628  秘书  mìshū  danh  thư ký
629  棉花  miánhua  danh  bông
630  面对  miànduì  động  đối mặt
631  面积  miànjī  danh  diện tích
632  面临  miànlín  động  đối mặt với
633  面试  miànshì  động, danh  phỏng vấn
634  苗条  miáotiao  tính  thon thả
635  描写  miáoxiě  động  miêu tả
636  敏感  mǐngǎn  tính  nhạy cảm
637  名牌  míngpái  danh  hàng hiệu
638  名片  míngpiàn  danh  danh thiếp
639  名胜古迹  míngshèng gǔjì  danh  danh lam thắng cảnh
640  明确  míngquè  tính, động  rõ ràng
641  明显  míngxiǎn  tính  rõ rệt
642  明星  míngxīng  danh  ngôi sao (nghệ sĩ)
643  命令  mìnglìng  danh, động  mệnh lệnh, ra lệnh
644  命运  mìngyùn  danh  vận mệnh
645  摸  mō  động  sờ, chạm
646  模仿  mófǎng  động  mô phỏng, bắt chước
647  模糊  móhu  tính  mơ hồ
648  摩托车  mótuōchē  danh  xe máy
649  陌生  mòshēng  tính  xa lạ
650  某  mǒu  đại  nào đó
651  木头  mùtou  danh  gỗ
652  目标  mùbiāo  danh  mục tiêu
653  目录  mùlù  danh  mục lục
654  目前  mùqián  danh  hiện nay
655  哪怕  nǎpà  liên  cho dù
656  难怪  nánguài  phó  thảo nào
657  难看  nánkàn  tính  khó coi
658  脑袋  nǎodai  danh  đầu, trí óc
659  内科  nèikē  danh  nội khoa
660  嫩  nèn  tính  non, mềm
661  能干  nénggàn  tính  tài giỏi
662  能源  néngyuán  danh  năng lượng
663  年代  niándài  danh  niên đại
664  年纪  niánjì  danh  tuổi tác
665  念  niàn  động  đọc, nhớ
666  宁可  nìngkě  phó  thà rằng
667  牛仔裤  niúzǎikù  danh  quần jean
668  浓  nóng  tính  đậm, đặc
669  农民  nóngmín  danh  nông dân
670  农业  nóngyè  danh  nông nghiệp
671  女士  nǚshì  danh  phu nhân, bà
672  偶然  ǒu'rán  tính, phó  ngẫu nhiên
673  拍  pāi  động  vỗ, chụp (ảnh)
674  排球  páiqiú  danh  bóng chuyền
675  派  pài  động  cử, phái
676  盼望  pànwàng  động  mong mỏi
677  培训  péixùn  động, danh  đào tạo
678  培养  péiyǎng  động  bồi dưỡng
679  赔偿  péicháng  động  bồi thường
680  佩服  pèifú  động  khâm phục
681  配合  pèihé  động  phối hợp
682  盆  pén  danh  chậu, bồn
683  碰  pèng  động  va, chạm
684  披  pī  động  khoác
685  批  pī  lượng, động  lô, phê duyệt
686  批准  pīzhǔn  động  phê chuẩn
687  疲劳  píláo  tính  mệt mỏi
688  匹  pǐ  lượng  con (ngựa), tấm (vải)
689  片  piàn  lượng, danh  phiến, mảnh
690  片面  piànmiàn  tính  phiến diện
691  飘  piāo  động  bay lơ lửng
692  频道  píndào  danh  kênh (TV)
693  平  píng  tính  bằng phẳng
694  平安  píng'ān  tính  bình an
695  平常  píngcháng  tính  bình thường
696  平等  píngděng  tính  bình đẳng
697  平方  píngfāng  danh  bình phương
698  平衡  pínghéng  tính, động  cân bằng
699  平静  píngjìng  tính  bình tĩnh, yên tĩnh
700  平均  píngjūn  tính, động  trung bình
701  评价  píngjià  động, danh  đánh giá
702  凭  píng  giới, động  dựa vào
703  迫切  pòqiè  tính  bức thiết
704  破产  pòchǎn  động  phá sản
705  破坏  pòhuài  động  phá hoại
706  期待  qīdài  động  mong đợi
707  期间  qījiān  danh  thời kỳ
708  其余  qíyú  đại  phần còn lại
709  奇迹  qíjì  danh  kỳ tích
710  企业  qǐyè  danh  doanh nghiệp
711  启发  qǐfā  động  gợi ý, rọi sáng
712  气氛  qìfēn  danh  bầu không khí
713  汽油  qìyóu  danh  xăng
714  牵  qiān  động  dắt, kéo
715  谦虚  qiānxū  tính  khiêm tốn
716  签字  qiānzì  động  ký tên
717  前途  qiántú  danh  tiền đồ
718  浅  qiǎn  tính  nông, nhạt
719  欠  qiàn  động  nợ
720  枪  qiāng  danh  súng
721  强调  qiángdiào  động  nhấn mạnh
722  强烈  qiángliè  tính  mãnh liệt
723  抢  qiǎng  động  cướp, giành
724  悄悄  qiāoqiāo  phó  lặng lẽ
725  瞧  qiáo  động  nhìn
726  巧妙  qiǎomiào  tính  khéo léo
727  切  qiē  động  thái, cắt
728  亲爱  qīn'ài  tính  thân ái
729  亲切  qīnqiè  tính  thân thiết
730  亲自  qīnzì  phó  đích thân
731  勤奋  qínfèn  tính  siêng năng
732  青  qīng  tính  xanh
733  青春  qīngchūn  danh  thanh xuân
734  青少年  qīngshàonián  danh  thanh thiếu niên
735  轻视  qīngshì  động  coi thường
736  轻易  qīngyì  phó, tính  dễ dàng
737  清淡  qīngdàn  tính  thanh đạm
738  情景  qíngjǐng  danh  quang cảnh
739  情绪  qíngxù  danh  cảm xúc
740  请求  qǐngqiú  động, danh  yêu cầu
741  庆祝  qìngzhù  động  chúc mừng
742  球迷  qiúmí  danh  người hâm mộ (bóng)
743  趋势  qūshì  danh  xu hướng
744  取消  qǔxiāo  động  hủy bỏ
745  娶  qǔ  động  lấy (vợ)
746  去世  qùshì  động  qua đời
747  圈  quān  danh  vòng, giới
748  权力  quánlì  danh  quyền lực
749  权利  quánlì  danh  quyền lợi
750  全面  quánmiàn  tính  toàn diện
751  劝  quàn  động  khuyên
752  缺乏  quēfá  động  thiếu hụt
753  确定  quèdìng  động, tính  xác định
754  确认  quèrèn  động  xác nhận
755  燃烧  ránshāo  động  bốc cháy
756  嚷  rǎng  động  kêu la
757  绕  rào  động  quấn, lượn vòng
758  热爱  rè'ài  động  yêu tha thiết
759  热烈  rèliè  tính  nhiệt liệt
760  热心  rèxīn  tính  nhiệt tình
761  人才  réncái  danh  nhân tài
762  人口  rénkǒu  danh  dân số
763  人类  rénlèi  danh  nhân loại
764  人生  rénshēng  danh  nhân sinh
765  人事  rénshì  danh  nhân sự
766  人物  rénwù  danh  nhân vật
767  人员  rényuán  danh  nhân viên
768  忍不住  rěnbuzhù  động  không nhịn được
769  日常  rìcháng  tính  thường ngày
770  日程  rìchéng  danh  lịch trình
771  日历  rìlì  danh  lịch
772  日用品  rìyòngpǐn  danh  đồ dùng hàng ngày
773  融化  rónghuà  động  tan chảy
774  荣幸  róngxìng  tính  vinh hạnh
775  荣誉  róngyù  danh  vinh dự
776  如何  rúhé  đại  như thế nào
777  如今  rújīn  danh  nay, hiện nay
778  软件  ruǎnjiàn  danh  phần mềm
779  弱  ruò  tính  yếu
780  洒  sǎ  động  rắc, rải
781  嗓子  sǎngzi  danh  cổ họng, giọng
782  色彩  sècǎi  danh  màu sắc
783  杀  shā  động  giết
784  沙漠  shāmò  danh  sa mạc
785  沙滩  shātān  danh  bãi cát
786  傻  shǎ  tính  ngốc
787  晒  shài  động  phơi (nắng)
788  删除  shānchú  động  xóa bỏ
789  闪电  shǎndiàn  danh  tia chớp
790  扇子  shànzi  danh  cái quạt
791  善良  shànliáng  tính  lương thiện
792  善于  shànyú  động  giỏi về
793  伤害  shānghài  động  tổn thương
794  商品  shāngpǐn  danh  hàng hóa
795  商务  shāngwù  danh  thương vụ
796  商业  shāngyè  danh  thương nghiệp
797  上当  shàngdàng  động  mắc lừa
798  蛇  shé  danh  con rắn
799  舍不得  shěbude  động  không nỡ
800  设备  shèbèi  danh  thiết bị
801  设计  shèjì  động, danh  thiết kế
802  设施  shèshī  danh  cơ sở vật chất
803  射击  shèjī  động  bắn súng
804  摄影  shèyǐng  động  nhiếp ảnh
805  伸  shēn  động  duỗi, chìa
806  身材  shēncái  danh  vóc dáng
807  身份  shēnfèn  danh  thân phận
808  深刻  shēnkè  tính  sâu sắc
809  神话  shénhuà  danh  thần thoại
810  神秘  shénmì  tính  thần bí
811  升  shēng  động  thăng, lên
812  生产  shēngchǎn  động  sản xuất
813  生动  shēngdòng  tính  sinh động
814  生长  shēngzhǎng  động  sinh trưởng
815  声调  shēngdiào  danh  thanh điệu
816  绳子  shéngzi  danh  sợi dây
817  省略  shěnglüè  động  lược bỏ
818  胜利  shènglì  động, danh  thắng lợi
819  失眠  shīmián  động  mất ngủ
820  失去  shīqù  động  mất đi
821  失业  shīyè  động  thất nghiệp
822  诗  shī  danh  thơ
823  狮子  shīzi  danh  sư tử
824  湿润  shīrùn  tính  ẩm ướt
825  石头  shítou  danh  hòn đá
826  时差  shíchā  danh  chênh lệch múi giờ
827  时代  shídài  danh  thời đại
828  时刻  shíkè  danh, phó  thời khắc, luôn luôn
829  时髦  shímáo  tính  hợp thời trang
830  时期  shíqī  danh  thời kỳ
831  时尚  shíshàng  danh, tính  thời thượng
832  实话  shíhuà  danh  lời nói thật
833  实践  shíjiàn  động, danh  thực tiễn
834  实习  shíxí  động  thực tập
835  实现  shíxiàn  động  thực hiện
836  实验  shíyàn  danh, động  thực nghiệm
837  实用  shíyòng  tính  thực dụng
838  食物  shíwù  danh  thức ăn
839  使劲儿  shǐjìnr  động  ra sức
840  始终  shǐzhōng  phó  từ đầu đến cuối
841  士兵  shìbīng  danh  binh lính
842  市场  shìchǎng  danh  thị trường
843  似的  shìde  trợ  tựa như
844  事实  shìshí  danh  sự thật
845  事物  shìwù  danh  sự vật
846  事先  shìxiān  danh  trước đó
847  试卷  shìjuàn  danh  bài thi
848  收获  shōuhuò  động, danh  thu hoạch
849  收据  shōujù  danh  biên lai
850  手工  shǒugōng  danh  thủ công
851  手术  shǒushù  danh  phẫu thuật
852  手套  shǒutào  danh  găng tay
853  手续  shǒuxù  danh  thủ tục
854  手指  shǒuzhǐ  danh  ngón tay
855  寿命  shòumìng  danh  tuổi thọ
856  受伤  shòushāng  động  bị thương
857  书架  shūjià  danh  giá sách
858  梳子  shūzi  danh  cái lược
859  舒适  shūshì  tính  thoải mái
860  输入  shūrù  động  nhập liệu
861  蔬菜  shūcài  danh  rau củ
862  熟练  shúliàn  tính  thành thạo
863  属于  shǔyú  động  thuộc về
864  鼠标  shǔbiāo  danh  chuột máy tính
865  数据  shùjù  danh  dữ liệu
866  数码  shùmǎ  danh  kỹ thuật số
867  摔  shuāi  động  ngã, ném
868  甩  shuǎi  động  quăng, vung
869  双方  shuāngfāng  danh  hai bên
870  税  shuì  danh  thuế
871  说服  shuōfú  động  thuyết phục
872  撕  sī  động  xé
873  丝绸  sīchóu  danh  tơ lụa
874  丝毫  sīháo  danh  mảy may
875  思考  sīkǎo  động  suy nghĩ
876  思想  sīxiǎng  danh  tư tưởng
877  私人  sīrén  danh  cá nhân, tư nhân
878  似乎  sìhū  phó  dường như
879  寺庙  sìmiào  danh  chùa chiền
880  随时  suíshí  phó  bất cứ lúc nào
881  碎  suì  tính, động  vỡ, nghiền nát
882  损失  sǔnshī  danh, động  tổn thất
883  缩短  suōduǎn  động  rút ngắn
884  缩小  suōxiǎo  động  thu hẹp
885  锁  suǒ  danh, động  ổ khóa, khóa
886  所  suǒ  lượng, trợ  ngôi (trường), cái
887  所谓  suǒwèi  tính  cái gọi là
888  塔  tǎ  danh  tháp
889  台阶  táijiē  danh  bậc thềm
890  太极拳  tàijíquán  danh  thái cực quyền
891  太太  tàitai  danh  phu nhân, vợ
892  谈判  tánpàn  động, danh  đàm phán
893  坦率  tǎnshuài  tính  thẳng thắn
894  烫  tàng  tính, động  bỏng, nóng
895  逃  táo  động  trốn, đào tẩu
896  逃避  táobì  động  trốn tránh
897  桃  táo  danh  quả đào
898  淘气  táoqì  tính  nghịch ngợm
899  讨价还价  tǎojià huánjià  cụm  mặc cả
900  套  tào  lượng, danh  bộ
901  特色  tèsè  danh  đặc sắc
902  特征  tèzhēng  danh  đặc trưng
903  提倡  tíchàng  động  đề xướng
904  提拔  tíbá  động  đề bạt
905  提纲  tígāng  danh  đề cương
906  提炼  tíliàn  động  đúc kết
907  提示  tíshì  động, danh  gợi ý
908  提心吊胆  tíxīn diàodǎn  cụm  nơm nớp lo sợ
909  跳水  tiàoshuǐ  động  nhảy cầu
910  调和  tiáohé  tính, động  hài hòa, hòa giải
911  调解  tiáojiě  động  hòa giải
912  调整  tiáozhěng  động  điều chỉnh
913  挑战  tiǎozhàn  động, danh  thách thức
914  通常  tōngcháng  phó  thông thường
915  通风  tōngfēng  động  thông gió
916  同胞  tóngbāo  danh  đồng bào
917  同时  tóngshí  liên  đồng thời
918  同意  tóngyì  động  đồng ý
919  同样  tóngyàng  tính  giống nhau
920  统治  tǒngzhì  động  thống trị
921  痛快  tòngkuài  tính  vui sướng, sảng khoái
922  偷  tōu  động  trộm
923  投入  tóurù  động  đầu tư, dấn thân
924  投降  tóuxiáng  động  đầu hàng
925  投诉  tóusù  động  khiếu nại
926  透明  tòumíng  tính  trong suốt
927  突出  tūchū  tính  nổi bật
928  土地  tǔdì  danh  đất đai
929  土豆  tǔdòu  danh  khoai tây
930  吐  tù  động  nôn
931  兔子  tùzi  danh  con thỏ
932  团圆  tuányuán  động  đoàn viên
933  推辞  tuīcí  động  từ chối
934  推广  tuīguǎng  động  quảng bá
935  推荐  tuījiàn  động  giới thiệu, đề cử
936  退步  tuìbù  động  thụt lùi
937  退休  tuìxiū  động  nghỉ hưu
938  吞  tūn  động  nuốt
939  托运  tuōyùn  động  ký gửi
940  脱离  tuōlí  động  tách rời
941  妥协  tuǒxié  động  thỏa hiệp
942  挖掘  wājué  động  khai quật
943  娃娃  wáwa  danh  em bé, búp bê
944  瓦  wǎ  danh  ngói
945  歪  wāi  tính  nghiêng, vẹo
946  外公  wàigōng  danh  ông ngoại
947  外交  wàijiāo  danh  ngoại giao
948  弯曲  wānqū  động, tính  uốn cong
949  完善  wánshàn  động, tính  hoàn thiện
950  完整  wánzhěng  tính  trọn vẹn
951  玩耍  wánshuǎ  động  vui chơi
952  玩意儿  wányìr  danh  đồ chơi, thứ gì đó
953  晚报  wǎnbào  danh  báo chiều
954  挽救  wǎnjiù  động  cứu vãn
955  万一  wànyī  liên  vạn nhất, lỡ như
956  往返  wǎngfǎn  động  đi đi về về
957  危害  wēihài  động, danh  gây hại
958  威风  wēifēng  tính  uy phong
959  威胁  wēixié  động  uy hiếp
960  维持  wéichí  động  duy trì
961  违背  wéibèi  động  vi phạm
962  伟大  wěidà  tính  vĩ đại
963  委屈  wěiqu  tính, động  uất ức, làm oan
964  委托  wěituō  động  ủy thác
965  位置  wèizhì  danh  vị trí
966  喂  wèi  động  cho ăn
967  胃  wèi  danh  dạ dày
968  温暖  wēnnuǎn  tính  ấm áp
969  温和  wēnhé  tính  ôn hòa
970  文件  wénjiàn  danh  văn kiện
971  文凭  wénpíng  danh  bằng cấp
972  文学  wénxué  danh  văn học
973  文明  wénmíng  danh, tính  văn minh
974  文字  wénzì  danh  văn tự, chữ viết
975  闻  wén  động  ngửi
976  问候  wènhòu  động  hỏi thăm
977  卧室  wòshì  danh  phòng ngủ
978  握手  wòshǒu  động  bắt tay
979  乌云  wūyún  danh  mây đen
980  诬陷  wūxiàn  động  vu khống
981  无端  wúduān  phó  vô cớ
982  无法  wúfǎ  động  không thể
983  无奈  wúnài  tính  bất đắc dĩ
984  无所谓  wúsuǒwèi  động  không quan trọng
985  武术  wǔshù  danh  võ thuật
986  舞台  wǔtái  danh  sân khấu
987  务必  wùbì  phó  nhất định phải
988  误解  wùjiě  động, danh  hiểu lầm
989  吸取  xīqǔ  động  tiếp thu, rút ra
990  吸收  xīshōu  động  hấp thụ
991  喜剧  xǐjù  danh  hài kịch
992  系  xì  động  buộc, thắt
993  系列  xìliè  danh  chuỗi, loạt
994  细胞  xìbāo  danh  tế bào
995  细菌  xìjūn  danh  vi khuẩn
996  峡谷  xiágǔ  danh  thung lũng hẹp
997  狭窄  xiázhǎi  tính  hẹp
998  下班  xiàbān  động  tan làm
999  下滑  xiàhuá  động  trượt xuống
1000  下列  xiàliè  động  dưới đây
1001  夏天  xiàtiān  danh  mùa hè
1002  先进  xiānjìn  tính  tiên tiến
1003  鲜艳  xiānyàn  tính  tươi sáng
1004  显得  xiǎnde  động  có vẻ
1005  显然  xiǎnrán  phó  rõ ràng
1006  显示  xiǎnshì  động  hiển thị
1007  县  xiàn  danh  huyện
1008  现代  xiàndài  danh  hiện đại
1009  现实  xiànshí  danh, tính  thực tế
1010  现象  xiànxiàng  danh  hiện tượng
1011  限制  xiànzhì  động  hạn chế
1012  相处  xiāngchǔ  động  chung sống
1013  相当  xiāngdāng  phó  tương đương, khá
1014  相对  xiāngduì  động, tính  tương đối
1015  相关  xiāngguān  động  liên quan
1016  相似  xiāngsì  tính  giống nhau
1017  想念  xiǎngniàn  động  nhớ nhung
1018  想象  xiǎngxiàng  động, danh  tưởng tượng
1019  享受  xiǎngshòu  động, danh  hưởng thụ
1020  项  xiàng  lượng  hạng mục
1021  项目  xiàngmù  danh  dự án
1022  象征  xiàngzhēng  động, danh  tượng trưng
1023  消防员  xiāofángyuán  danh  lính cứu hỏa
1024  消耗  xiāohào  động  tiêu hao
1025  销毁  xiāohuǐ  động  tiêu hủy
1026  消失  xiāoshī  động  biến mất
1027  销售  xiāoshòu  động  bán hàng
1028  小看  xiǎokàn  động  coi thường
1029  小心  xiǎoxīn  động, tính  cẩn thận
1030  孝顺  xiàoshùn  tính  hiếu thảo
1031  效率  xiàolǜ  danh  hiệu suất
1032  歇  xiē  động  nghỉ ngơi
1033  斜  xié  tính  nghiêng
1034  协议  xiéyì  danh  thỏa thuận
1035  协会  xiéhuì  danh  hiệp hội
1036  协助  xiézhù  động  hỗ trợ
1037  心理  xīnlǐ  danh  tâm lý
1038  心脏  xīnzàng  danh  tim
1039  欣赏  xīnshǎng  động  thưởng thức
1040  信号  xìnhào  danh  tín hiệu
1041  信任  xìnrèn  động, danh  tin tưởng
1042  行走  xíngzǒu  động  đi lại
1043  行政  xíngzhèng  danh  hành chính
1044  行动  xíngdòng  động, danh  hành động
1045  行人  xíngrén  danh  người đi bộ
1046  行为  xíngwéi  danh  hành vi
1047  形成  xíngchéng  động  hình thành
1048  形容  xíngróng  động  miêu tả
1049  形式  xíngshì  danh  hình thức
1050  形势  xíngshì  danh  tình thế
1051  形象  xíngxiàng  danh  hình tượng
1052  形状  xíngzhuàng  danh  hình dạng
1053  性  xìng  danh  tính, giới tính
1054  性质  xìngzhì  danh  tính chất
1055  胸  xiōng  danh  ngực
1056  兄弟  xiōngdì  danh  anh em
1057  休闲  xiūxián  danh, tính  giải trí
1058  修改  xiūgǎi  động  sửa đổi
1059  虚心  xūxīn  tính  khiêm tốn
1060  叙述  xùshù  động  thuật lại
1061  宣布  xuānbù  động  tuyên bố
1062  宣传  xuānchuán  động  tuyên truyền
1063  推传  xuānchuán  (lặp từ - bỏ)
1064  宣誓  xuānshì  động  tuyên thệ
1065  悬挂  xuánguà  động  treo
1066  选择  xuǎnzé  động, danh  lựa chọn
1067  削  xuē  động  gọt
1068  学费  xuéfèi  danh  học phí
1069  学问  xuéwèn  danh  học vấn
1070  血液  xuèyè  danh  máu
1071  询问  xúnwèn  động  hỏi
1072  寻找  xúnzhǎo  động  tìm kiếm
1073  训炼  xùnliàn  động, danh  huấn luyện
1074  迅速  xùnsù  tính  nhanh chóng
1075  押金  yājīn  danh  tiền cọc
1076  牙齿  yáchǐ  danh  răng
1077  压抑  yāyì  tính  đè nén, u uất
1078  亚军  yàjūn  danh  á quân
1079  严寒  yánhán  tính  lạnh buốt
1080  掩耳盗铃  yǎn'ěr dàolíng  cụm  bịt tai trộm chuông
1081  眼光  yǎnguāng  danh  tầm nhìn
1082  演示  yǎnshì  động  thuyết trình
1083  演奏  yǎnzòu  động  biểu diễn nhạc cụ
1084  厌恶  yànwù  động  chán ghét
1085  验证  yànzhèng  động  xác nhận
1086  洋溢  yángyì  động  tràn ngập
1087  摇摆  yáobǎi  động  đung đưa
1088  摇滚  yáogǔn  danh  nhạc rock
1089  咬  yǎo  động  cắn
1090  要命  yàomìng  tính  chết mất (cực kỳ)
1091  要素  yàosù  danh  yếu tố
1092  野心  yěxīn  danh  dã tâm
1093  一辈子  yíbèizi  danh  cả đời
1094  一段  yíduàn  lượng  một đoạn
1095  一旦  yídàn  liên  một khi
1096  一致  yízhì  tính  nhất trí
1097  移动  yídòng  động  di chuyển
1098  移民  yímín  động, danh  di cư, người di cư
1099  遗憾  yíhàn  tính, danh  hối tiếc
1100  疑问  yíwèn  danh  nghi vấn
1101  乙  yǐ  danh  ất, thứ hai
1102  以及  yǐjí  liên  và
1103  以来  yǐlái  danh  từ... đến nay
1104  依赖  yīlài  động  dựa dẫm
1105  依据  yījù  danh  căn cứ
1106  依法  yīfǎ  phó  theo pháp luật
1107  意料  yìliào  danh  sự dự đoán
1108  意味  yìwèi  động  có nghĩa là
1109  义务  yìwù  danh  nghĩa vụ
1110  意向  yìxiàng  danh  ý định
1111  毅力  yìlì  danh  nghị lực
1112  遗产  yíchǎn  danh  di sản
1113  遗传  yíchuán  động, danh  di truyền
1114  仪器  yíqì  danh  thiết bị
1115  以便  yǐbiàn  liên  để cho
1116  以免  yǐmiǎn  liên  để tránh
1117  以前  yǐqián  danh  trước kia
1118  以及  yǐjí  (lặp từ - bỏ)
1119  以便  yǐbiàn  (lặp từ - bỏ)
1120  依靠  yīkào  động  dựa vào
1121  依然  yīrán  phó  vẫn như cũ
1122  一律  yílǜ  phó  như nhau
1123  一生  yìshēng  danh  cả đời
1124  一视同仁  yíshì tóngrén  cụm  đối xử bình đẳng
1125  一手  yìshǒu  lượng  một tay
1126  一向  yíxiàng  phó  vốn dĩ
1127  意味着  yìwèizhe  (lặp từ - bỏ)
1128  移植  yízhí  động  cấy ghép
1129  议论  yìlùn  động  bàn luận
1130  艺术  yìshù  (lặp từ - bỏ)
1131  异常  yìcháng  tính  bất thường
1132  抑制  yìzhì  động  kìm nén
1133  阴谋  yīnmóu  danh  âm mưu
1134  音响  yīnxiǎng  danh  âm thanh
1135  引用  yǐnyòng  động  trích dẫn
1136  隐患  yǐnhuàn  danh  mối nguy tiềm ẩn
1137  隐藏  yǐncáng  động  che giấu
1138  印  yìn  động  in
1139  英雄  yīngxióng  danh  anh hùng
1140  应付  yìngfu  động  đối phó
1141  拥抱  yōngbào  động  ôm
1142  拥有  yōngyǒu  động  sở hữu
1143  拥挤  yōngjǐ  tính  đông đúc
1144  勇气  yǒngqì  danh  dũng khí
1145  优美  yōuměi  tính  tươi đẹp
1146  优惠  yōuhuì  tính, danh  ưu đãi
1147  优势  yōushì  danh  ưu thế
1148  优越  yōuyuè  tính  ưu việt
1149  悠久  yōujiǔ  tính  lâu đời
1150  忧郁  yōuyù  tính  u sầu
1151  邮票  yóupiào  danh  con tem
1152  油炸  yóuzhá  động  chiên giòn
1153  游泳  yóuyǒng  (đã học ở HSK2)
1154  游览  yóulǎn  động  tham quan
1155  犹豫  yóuyù  động  do dự
1156  有待  yǒudài  động  chờ đợi
1157  有利  yǒulì  tính  có lợi
1158  幼儿园  yòu'éryuán  danh  trường mẫu giáo
1159  愚蠢  yúchǔn  tính  ngu xuẩn
1160  渔民  yúmín  danh  ngư dân
1161  预报  yùbào  động, danh  dự báo
1162  预防  yùfáng  động  phòng ngừa
1163  预算  yùsuàn  danh  ngân sách
1164  预期  yùqī  động  kỳ vọng
1165  元旦  yuándàn  danh  ngày Tết Dương lịch
1166  员工  yuángōng  danh  nhân viên
1167  圆满  yuánmǎn  tính  viên mãn
1168  缘故  yuángù  danh  nguyên cớ
1169  约束  yuēshù  động  ràng buộc
1170  乐器  yuèqì  danh  nhạc cụ
1171  阅览室  yuèlǎnshì  danh  phòng đọc
1172  云  yún  (đã học ở HSK4)
1173  允许  yǔnxǔ  (đã học ở HSK4)
1174  匀称  yúnchèn  tính  cân đối
1175  灾害  zāihài  danh  thảm họa
1176  再生  zàishēng  động  tái sinh
1177  赞成  zànchéng  động  tán thành
1178  赞美  zànměi  động  khen ngợi
1179  糟糕  zāogāo  tính  tồi tệ
1180  造成  zàochéng  động  gây ra
1181  责备  zébèi  động  trách mắng
1182  摘  zhāi  động  hái
1183  窄  zhǎi  tính  hẹp
1184  粘  zhān  động  dán, dính
1185  占领  zhànlǐng  động  chiếm đóng
1186  战争  zhànzhēng  danh  chiến tranh
1187  张贴  zhāngtiē  động  dán (thông báo)
1188  掌握  zhǎngwò  động  nắm vững
1189  账户  zhànghù  danh  tài khoản
1190  照样  zhàoyàng  phó  vẫn như cũ
1191  招待  zhāodài  động  chiêu đãi
1192  着火  zháohuǒ  động  bốc cháy
1193  召开  zhàokāi  động  triệu tập (họp)
1194  珍贵  zhēnguì  tính  trân quý
1195  珍惜  zhēnxī  động  trân trọng
1196  针对  zhēnduì  động  nhắm vào
1197  征求  zhēngqiú  động  thu thập, tìm kiếm
1198  挣扎  zhēngzhá  động  giãy giụa
1199  睁  zhēng  động  mở (mắt)
1200  整齐  zhěngqí  tính  ngăn nắp
1201  整体  zhěngtǐ  danh  tổng thể
1202  政治  zhèngzhì  danh  chính trị
1203  政府  zhèngfǔ  danh  chính phủ
1204  证件  zhèngjiàn  danh  giấy tờ tùy thân
1205  证据  zhèngjù  danh  bằng chứng
1206  政策  zhèngcè  danh  chính sách
1207  支  zhī  lượng  chiếc (bút, gậy)
1208  枝  zhī  lượng  cành
1209  支付  zhīfù  động  thanh toán
1210  支配  zhīpèi  động  chi phối
1211  支援  zhīyuán  động  chi viện
1212  之所以  zhīsuǒyǐ  liên  sở dĩ
1213  直接  zhíjiē  (đã học HSK4)
1214  直径  zhíjìng  danh  đường kính
1215  职员  zhíyuán  danh  nhân viên
1216  纸张  zhǐzhāng  danh  giấy
1217  只会  zhǐhuì  động  chỉ huy
1218  志向  zhìxiàng  danh  chí hướng
1219  志愿者  zhìyuànzhě  danh  tình nguyện viên
1220  智慧  zhìhuì  danh  trí tuệ
1221  制造  zhìzào  động  chế tạo
1222  制作  zhìzuò  động  chế tác
1223  治愈  zhìyù  động  chữa trị
1224  中介  zhōngjiè  danh  trung gian
1225  中心  zhōngxīn  danh  trung tâm
1226  中旬  zhōngxún  danh  trung tuần
1227  终点  zhōngdiǎn  danh  điểm cuối
1228  终于  zhōngyú  phó  cuối cùng
1229  终止  zhōngzhǐ  động  chấm dứt
1230  众所周知  zhòngsuǒ zhōuzhī  cụm  ai cũng biết
1231  重叠  chóngdié  động  chồng chéo
1232  重量  zhòngliàng  danh  trọng lượng
1233  周到  zhōudào  tính  chu đáo
1234  周末  zhōumò  danh  cuối tuần
1235  皱纹  zhòuwén  danh  nếp nhăn
1236  逐渐  zhújiàn  phó  dần dần
1237  主管  zhǔguǎn  danh, động  chủ quản
1238  主动  zhǔdòng  tính  chủ động
1239  主观  zhǔguān  tính  chủ quan
1240  主人  zhǔrén  danh  chủ nhà
1241  主任  zhǔrèn  danh  chủ nhiệm
1242  主席  zhǔxí  danh  chủ tịch
1243  主张  zhǔzhāng  động, danh  chủ trương
1244  助手  zhùshǒu  danh  trợ lý
1245  住宅  zhùzhái  danh  nhà ở
1246  注视  zhùshì  động  chú ý nhìn
1247  注射  zhùshè  động  tiêm
1248  注册  zhùcè  động  đăng ký (tài khoản)
1249  祝福  zhùfú  động, danh  chúc phúc
1250  抓  zhuā  động  nắm, bắt
1251  专家  zhuānjiā  danh  chuyên gia
1252  专心  zhuānxīn  tính  chuyên tâm
1253  转变  zhuǎnbìan  động  chuyển biến
1254  转告  zhuǎngào  động  nhắn lại
1255  装  zhuāng  động  đựng, giả vờ
1256  装饰  zhuāngshì  động, danh  trang trí
1257  装修  zhuāngxiū  động  sửa sang
1258  撞  zhuàng  động  đụng, va chạm
1259  追求  zhuīqiú  động  theo đuổi
1260  咨询  zīxún  động, danh  tư vấn
1261  姿势  zīshì  danh  tư thế
1262  资格  zīgé  danh  tư cách
1263  资金  zījīn  danh  vốn
1264  资料  zīliào  danh  tư liệu
1265  资产  zīchǎn  danh  tài sản
1266  字母  zìmǔ  danh  chữ cái
1267  自信  zìxìn  (đã học HSK4)
1268  自愿  zìyuàn  động  tự nguyện
1269  宗教  zōngjiào  danh  tôn giáo
1270  综合  zōnghé  động, tính  tổng hợp
1271  总  zǒng  phó  luôn luôn, tổng
1272  总统  zǒngtǒng  danh  tổng thống
1273  组  zǔ  lượng, danh  nhóm
1274  组合  zǔhé  động, danh  tổ hợp
1275  组织  zǔzhī  động, danh  tổ chức
1276  阻止  zǔzhǐ  động  ngăn chặn
1277  钻研  zuānyán  động  nghiên cứu sâu
1278  嘴  zuǐ  danh  cái miệng
1279  醉  zuì  tính  say
1280  尊敬  zūnjìng  động, tính  tôn kính
1281  遵守  zūnshǒu  động  tuân thủ
1282  作品  zuòpǐn  danh  tác phẩm
1283  作为  zuòwéi  danh, giới  tác phẩm, coi như là
1284  作文  zuòwén  danh  bài văn
1285  座  zuò  lượng  tòa (nhà), ngọn (núi)
1286  座右铭  zuòyòumíng  danh  châm ngôn
1287  做工  zuògōng  động  làm công
1288  做生意  zuò shēngyì  cụm  buôn bán
1289  作法  zuòfǎ  danh  cách làm
1290  做人  zuòrén  động  cách làm người
1291  作业  zuòyè  danh  bài tập
1292  作用  zuòyòng  danh  tác dụng
1293  座位  zuòwèi  (đã học HSK4)
1294  做法  zuòfǎ  (lặp lại - bỏ)
1295  作业  zuòyè  (lặp lại - bỏ)
1296  总结  zǒngjié  (đã học HSK4)
1297  最后  zuìhòu  tính  cuối cùng
1298  总算  zǒngsuàn  phó  cuối cùng thì
1299  总共  zǒnggòng  phó  tổng cộng
1300  总算  zǒngsuàn  (lặp lại - bỏ)
        ` // Bạn dán tiếp HSK5 vào đây
    },
    "hsk6": {
        title: "HSK6 Khóa thiên tài",
        wordsPerList: 30,
        data: `
1  哀求  āiqiú  động  van xin
2  爱不释手  àibúshìshǒu  cụm  yêu thích không rời tay
3  爱戴  àidài  động  kính yêu
4  暧昧  àimèi  tính  mập mờ, ám muội
5  安置  ānzhì  động  an bài, sắp xếp
6  按摩  ànmó  động  mát-xa
7  按揭  ànjiē  động  trả góp (mua nhà)
8  案例  ànlì  danh  án lệ, trường hợp mẫu
9  按理  ànlǐ  phó  theo lý mà nói
10 按摩  ànmó  (lặp lại - bỏ)
11 暗示  ànshì  động, danh  ám chỉ
12 昂贵  ángguì  tính  đắt đỏ
13 熬  áo  động  ninh, hầm, chịu đựng
14 奥秘  àomì  danh  bí ẩn
15 扒  bā  động  bóc, cậy
16 把关  bǎguān  động  giữ chốt, kiểm soát
17 把手  bǎshǒu  danh  tay cầm
18 霸道  bàdào  tính  bá đạo
19 罢工  bàgōng  động  đình công
20 掰  bāi  động  bẻ
21 百思不得其解  bǎisī bùdéqíjiě  cụm  suy nghĩ mãi không ra
22 拜访  bàifǎng  động  thăm hỏi
23 拜年  bàinián  động  chúc Tết
24 拜托  bàituō  động  nhờ vả
25 败坏  bàihuài  động  phá hoại, làm hư hỏng
26 颁布  bānbù  động  ban bố
27 颁发  bānfā  động  ban phát, trao tặng
28 斑点  bāndiǎn  danh  đốm
29 版本  bǎnběn  danh  phiên bản
30 半途而废  bàntú'érfèi  cụm  bỏ dở giữa chừng
31 伴侣  bànlǚ  danh  bạn đời
32 伴随  bànsuí  động  đi kèm, theo cùng
33 扮演  bànyǎn  động  đóng vai
34 磅  bàng  lượng  pound (đơn vị cân)
35 绑架  bǎngjià  động  bắt cóc
36 榜样  bǎngyàng  danh  tấm gương
37 蚌  bàng  danh  con trai, con hến
38 包庇  bāobì  động  bao che
39 包袱  bāofu  danh  gánh nặng (nghĩa bóng)
40 包含  bāohán  (đã học HSK5)
41 包揽  bāolǎn  động  bao thầu
42 包围  bāowéi  động  bao vây
43 包装  bāozhuāng  động, danh  đóng gói
44 饱和  bǎohé  tính  bão hòa
45 保健  bǎojiàn  danh  bảo vệ sức khỏe
46 保密  bǎomì  động  giữ bí mật
47 保姆  bǎomǔ  danh  bảo mẫu
48 保守  bǎoshǒu  tính, động  bảo thủ, giữ gìn
49 保卫  bǎowèi  động  bảo vệ (tổ quốc, an ninh)
50 保养  bǎoyǎng  động  bảo dưỡng
51 保障  bǎozhàng  động, danh  bảo đảm
52 保重  bǎozhòng  động  bảo trọng
53 抱负  bàofù  danh  hoài bão
54 报仇  bàochóu  động  báo thù
55 报酬  bàochou  danh  thù lao
56 报复  bàofù  động  trả thù
57 报销  bàoxiāo  động  thanh toán hóa đơn
58 爆发  bàofā  động  bùng nổ
59 爆炸  bàozhà  động  nổ
60 曝光  bàoguāng  động  phơi bày, phơi sáng
61 暴力  bàolì  danh  bạo lực
62 暴露  bàolù  động  lộ ra, phơi bày
63 悲哀  bēi'āi  tính  bi ai, đau buồn
64 悲惨  bēicǎn  tính  bi thảm
65 卑鄙  bēibǐ  tính  hèn hạ
66 背叛  bèipàn  động  phản bội
67 背诵  bèisòng  động  học thuộc lòng
68 备份  bèifèn  động, danh  sao lưu
69 被动  bèidòng  tính  bị động
70 奔波  bēnbō  động  bôn ba
71 奔驰  bēnchí  động  lao nhanh
72 本能  běnnéng  danh  bản năng
73 本人  běnrén  đại  bản thân
74 本事  běnshi  danh  tài năng
75 笨拙  bènzhuó  tính  vụng về
76 崩  bēng  động  vỡ, nổ
77 崩溃  bēngkuì  động  sụp đổ
78 蹦  bèng  động  nhảy
79 迸发  bèngfā  động  phát ra
80 逼迫  bīpò  động  ép buộc
81 鼻涕  bítì  danh  nước mũi
82 比方  bǐfang  danh  ví dụ
83 比喻  bǐyù  động, danh  ví von
84 比重  bǐzhòng  danh  tỷ trọng
85 鄙视  bǐshì  động  khinh thường
86 必修  bìxiū  tính  bắt buộc (môn học)
87 闭塞  bìsè  tính  bế tắc, lạc hậu
88 弊病  bìbìng  danh  tệ nạn
89 弊端  bìduān  danh  nhược điểm
90 臂膀  bìbǎng  danh  cánh tay
91 边疆  biānjiāng  danh  biên cương
92 边境  biānjìng  danh  biên giới
93 边缘  biānyuán  danh  bìa, rìa
94 编织  biānzhī  động  đan, dệt
95 鞭策  biāncè  động  thúc giục
96 贬低  biǎndī  động  hạ thấp
97 贬义  biǎnyì  danh  nghĩa xấu
98 扁  biǎn  tính  dẹt
99 变故  biàngù  danh  biến cố
100 变迁  biànqiān  danh  thay đổi (lịch sử, thời đại)
101 变质  biànzhì  động  biến chất
102 便当  biàndang  danh  cơm hộp
103 便利  biànlì  tính  tiện lợi
104 辩护  biànhù  động  biện hộ
105 辩解  biànjiě  động  biện giải
106 辨认  biànrèn  động  nhận diện
107 辫子  biànzi  danh  bím tóc
108 标本  biāoběn  danh  mẫu vật
109 标记  biāojì  danh, động  ký hiệu
110 标题  biāotí  danh  tiêu đề
111 标致  biāozhi  tính  đẹp, xinh xắn
112 表决  biǎojué  động  biểu quyết
113 表态  biǎotài  động  bày tỏ thái độ
114 表彰  biǎozhāng  động  khen thưởng
115 憋  biē  động  nén (hơi, cười)
116 别墅  biéshù  danh  biệt thự
117 别致  biézhì  tính  độc đáo
118 别扭  bièniu  tính  khó chịu, gượng gạo
119 濒临  bīnlín  động  bên bờ vực
120 冰雪  bīngxuě  danh  băng tuyết
121 并存  bìngcún  động  cùng tồn tại
122 并购  bìnggòu  động  mua lại (doanh nghiệp)
123 并非  bìngfēi  phó  không phải là
124 并列  bìngliè  động  song song
125 拨  bō  động  gạt, quay (số)
126 波浪  bōlàng  danh  sóng
127 波涛汹涌  bōtāo xiōngyǒng  cụm  sóng cuộn trào
128 剥削  bōxuē  động  bóc lột
129 博大精深  bódà jīngshēn  cụm  thâm sâu rộng lớn
130 博览会  bólǎnhuì  danh  triển lãm
131 薄弱  bóruò  tính  yếu ớt
132 搏斗  bódòu  động  chiến đấu
133 补偿  bǔcháng  động  bồi thường
134 补救  bǔjiù  động  cứu vãn
135 补贴  bǔtiē  danh  trợ cấp
136 捕捉  bǔzhuō  động  bắt giữ
137 不得而知  bùdé'érzhī  cụm  không thể biết được
138 不敢当  bùgǎndāng  cụm  không dám nhận (khen)
139 不可思议  bùkě sīyì  cụm  không thể tưởng tượng
140 不愧  bùkuì  phó  không hổ thẹn
141 不堪  bùkān  tính  không chịu nổi
142 不免  bùmiǎn  phó  không tránh khỏi
143 不时  bùshí  phó  thỉnh thoảng
144 不惜  bùxī  động  không tiếc
145 不相上下  bùxiāng shàngxià  cụm  ngang tài ngang sức
146 不言而喻  bùyán'éryù  cụm  không cần nói cũng biết
147 不由得  bùyóude  phó  không thể không
148 不折不扣  bùzhé bùkòu  cụm  trọn vẹn, đích thực
149 布置  bùzhì  động  bố trí
150 部位  bùwèi  danh  bộ phận
151 才干  cáigàn  danh  tài năng
152 财富  cáifù  danh  của cải
153 财务  cáiwù  danh  tài chính
154 财政  cáizhèng  danh  tài chính quốc gia
155 裁缝  cáifeng  danh  thợ may
156 裁判  cáipàn  danh, động  trọng tài
157 裁员  cáiyuán  động  cắt giảm nhân sự
158 采纳  cǎinà  động  tiếp thu
159 采摘  cǎizhāi  động  hái
160 彩票  cǎipiào  danh  xổ số
161 参谋  cānmóu  danh  cố vấn
162 参照  cānzhào  động  tham chiếu
163 蚕  cán  danh  con tằm
164 残酷  cánkù  tính  tàn khốc
165 残留  cánliú  động  tồn dư
166 残忍  cánrěn  tính  tàn nhẫn
167 灿烂  cànlàn  tính  rực rỡ
168 仓促  cāngcù  tính  vội vã
169 仓库  cāngkù  danh  kho
170 苍白  cāngbái  tính  tái nhợt
171 苍茫  cāngmáng  tính  mênh mông
172 操练  cāoliàn  động  luyện tập
173 操纵  cāozòng  động  thao túng
174 草率  cǎoshuài  tính  qua loa
175 嘈杂  cáozá  tính  ồn ào
176 策划  cèhuà  động  lên kế hoạch
177 策略  cèlüè  danh  chiến lược
178 侧面  cèmiàn  danh  bên cạnh, mặt bên
179 层出不穷  céngchū bùqióng  cụm  nhiều vô kể
180 层次  céngcì  danh  tầng lớp
181 差距  chājù  (đã học HSK5)
182 查获  cháhuò  động  phát hiện và bắt giữ
183 刹车  shāchē  động  phanh xe
184 诧异  chàyì  tính  ngạc nhiên
185 柴油  cháiyóu  danh  dầu diesel
186 搀  chān  động  đỡ, dìu
187 馋  chán  tính  tham ăn
188 缠绕  chánrào  động  quấn quýt
189 产业  chǎnyè  danh  ngành công nghiệp
190 阐述  chǎnshù  động  diễn giải
191 颤抖  chàndǒu  động  run rẩy
192 昌盛  chāngshèng  tính  phồn vinh
193 尝试  chángshì  động  thử
194 常年  chángnián  danh  quanh năm
195 尝尽  chángjìn  động  nếm trải hết
196 偿还  chánghuán  động  trả nợ
197 场合  chǎnghé  danh  trường hợp
198 场面  chǎngmiàn  danh  hiện trường
199 场所  chǎngsuǒ  danh  nơi chốn
200 敞开  chǎngkāi  động  mở rộng
201 倡导  chàngdǎo  động  xướng ngôn
202 畅销  chàngxiāo  động  bán chạy
203 畅通  chàngtōng  tính  thông suốt
204 倡议  chàngyì  động, danh  đề xướng
205 超标  chāobiāo  động  vượt chuẩn
206 超越  chāoyuè  động  vượt qua
207 超支  chāozhī  động  chi tiêu quá mức
208 潮汐  cháoxī  danh  thủy triều
209 嘲笑  cháoxiào  động  chế giễu
210 撤退  chètuì  động  rút lui
211 撤销  chèxiāo  động  hủy bỏ
212 沉淀  chéndiàn  động  lắng đọng
213 沉浮  chénfú  danh  thăng trầm
214 沉闷  chénmèn  tính  u uất
215 沉思  chénsī  động  trầm tư
216 沉重  chénzhòng  tính  nặng nề
217 陈旧  chénjiù  tính  cũ kỹ
218 陈列  chénliè  động  trưng bày
219 陈述  chénshù  động  trình bày
220 衬托  chèntuō  động  làm nổi bật
221 称号  chēnghào  danh  danh hiệu
222 成本  chéngběn  danh  giá thành
223 成交  chéngjiāo  động  thỏa thuận mua bán
224 成就  chéngjiù  danh  thành tựu
225 成员  chéngyuán  danh  thành viên
226 诚挚  chéngzhì  tính  chân thành
227 承办  chéngbàn  động  đảm nhận
228 承包  chéngbāo  động  thầu
229 承诺  chéngnuò  động, danh  hứa hẹn
230 充当  chōngdāng  động  đóng vai trò
231 充沛  chōngpèi  tính  đầy đủ
232 充实  chōngshí  tính  phong phú
233 冲突  chōngtū  danh, động  xung đột
234 重叠  chóngdié  (đã học HSK5)
235 重复  chóngfù  (đã học HSK5)
236 崇拜  chóngbài  động  sùng bái
237 崇高  chónggāo  tính  cao cả
238 稠密  chóumì  tính  dày đặc
239 筹备  chóubèi  động  chuẩn bị
240 丑恶  chǒu'è  tính  xấu xa
241 出版社  chūbǎnshè  danh  nhà xuất bản
242 出发点  chūfādiǎn  danh  xuất phát điểm
243 出路  chūlù  danh  lối thoát
244 出卖  chūmài  động  bán đứng
245 出身  chūshēn  danh  xuất thân
246 出神  chūshén  động  xuất thần
247 出手  chūshǒu  động  ra tay
248 出席  chūxí  (đã học HSK5)
249 出言不逊  chūyán bùxùn  cụm  nói năng hỗn xược
250 储蓄  chǔxù  động, danh  tiết kiệm, tiền gửi
251 触犯  chùfàn  động  xâm phạm
252 触动  chùdòng  động  đụng chạm, cảm động
253 创始人  chuàngshǐrén  danh  người sáng lập
254 创意  chuàngyì  danh  ý tưởng sáng tạo
255 吹牛  chuīniú  động  nổ (nói khoác)
256 垂头丧气  chuítóu sàngqì  cụm  chán nản
257 垂直  chuízhí  tính  thẳng đứng
258 纯粹  chúncuì  tính  thuần túy
259 纯洁  chúnjié  tính  trong trắng
260 词语  cíyǔ  (đã học HSK5)
261 慈祥  cíxiáng  tính  từ bi
262 磁带  cídài  danh  băng từ
263 雌雄  cíxióng  danh  giống đực cái
264 伺候  cìhòu  động  phục vụ
265 刺  cì  động  đâm, châm
266 次品  cìpǐn  danh  hàng kém chất lượng
267 从容  cóngróng  tính  bình tĩnh
268 凑合  còuhe  động  tạm bợ
269 粗鲁  cūlǔ  tính  thô lỗ
270 窜  cuàn  động  chạy trốn, vọt
271 摧残  cuīcán  động  tàn phá
272 脆弱  cuìruò  tính  yếu đuối
273 搓  cuō  động  xoa (tay)
274 磋商  cuōshāng  động  thương thảo
275 挫折  cuòzhé  danh  trắc trở
276 搭  dā  động  treo, bắt (cầu)
277 搭档  dādàng  danh  đối tác
278 达成  dáchéng  động  đạt được
279 答辩  dábiàn  động  phản biện
280 歹徒  dǎitú  danh  kẻ xấu
281 代价  dàijià  danh  cái giá
282 代理  dàilǐ  động, danh  đại lý
283 带领  dàilǐng  động  dẫn dắt
284 逮捕  dàibǔ  động  bắt giữ
285 怠慢  dàimàn  động  lãnh đạm
286 担保  dānbǎo  động  đảm bảo
287 胆怯  dǎnqiè  tính  nhút nhát
288 淡季  dànjì  danh  mùa thấp điểm
289 诞辰  dànchén  danh  ngày sinh (trang trọng)
290 诞生  dànshēng  động  ra đời
291 弹劾  tánhé  động  đàn hặc
292 导弹  dǎodàn  danh  tên lửa
293 捣乱  dǎoluàn  động  gây rối
294 导航  dǎoháng  danh  điều hướng
295 导火线  dǎohuǒxiàn  danh  ngòi nổ
296 倒闭  dǎobì  động  phá sản
297 盗窃  dàoqiè  động  trộm cắp
298 稻谷  dàogǔ  danh  lúa gạo
299 登机  dēngjī  động  lên máy bay
300 登记  dēngjì  (đã học HSK5)
301 登陆  dēnglù  động  đổ bộ
302 登录  dēnglù  động  đăng nhập
303 等候  děnghòu  động  đợi chờ
304 瞪  dèng  động  trợn mắt
305 堤坝  dībà  danh  đê đập
306 敌视  díshì  động  thù địch
307 抵制  dǐzhì  động  tẩy chay
308 抵达  dǐdá  động  đến
309 底部  dǐbù  danh  đáy
310 递进  dìjìn  động  tăng tiến
311 地势  dìshì  danh  địa thế
312 缔造  dìzào  động  gây dựng
313 颠簸  diānbǒ  động  xóc, rung lắc
314 颠倒  diāndǎo  động  đảo ngược
315 点缀  diǎnzhuì  động  tô điểm
316 垫  diàn  động  lót
317 惦记  diànjì  động  nhớ nhung
318 奠定  diàndìng  động  đặt nền móng
319 凋谢  diāoxiè  động  héo rụng
320 雕刻  diāokè  động  điêu khắc
321 雕塑  diāosù  danh  điêu khắc
322 吊销  diàoxiāo  động  thu hồi (giấy phép)
323 跌倒  diēdǎo  động  ngã
324 丁  dīng  danh  đinh, người
325 盯  dīng  động  nhìn chằm chằm
326 定期  dìngqī  phó  định kỳ
327 定向  dìngxiàng  động  định hướng
328 定义  dìngyì  danh  định nghĩa
329 丢人  diūrén  động  mất mặt
330 丢三落四  diūsān làsì  cụm  đãng trí
331 陡峭  dǒuqiào  tính  dốc đứng
332 逗留  dòuliú  động  nán lại
333 斗争  dòuzhēng  động, danh  đấu tranh
334 独裁  dúcái  danh  độc tài
335 督促  dūcù  động  đôn đốc
336 毒品  dúpǐn  danh  ma túy
337 独创  dúchuàng  động  sáng tạo độc bản
338 独生子女  dúshēng zǐnǚ  danh  con một
339 独特  dútè  (đã học HSK5)
340 堵塞  dǔsè  động  tắc nghẽn
341 赌博  dǔbó  động  đánh bạc
342 笃信  dǔxìn  động  tin tưởng tuyệt đối
343 杜绝  dùjué  động  chấm dứt hoàn toàn
344 端  duān  động  bưng
345 端正  duānzhèng  tính, động  ngay ngắn
346 短促  duǎncù  tính  ngắn ngủi
347 断定  duàndìng  động  khẳng định
348 断绝  duànjué  động  cắt đứt
349 堆积  duījī  động  tích tụ
350 对策  duìcè  danh  đối sách
351 对称  duìchèn  tính  đối xứng
352 对抗  duìkàng  động  đối kháng
353 对立  duìlì  động  đối lập
354 兑现  duìxiàn  động  thực hiện (lời hứa)
355 队伍  duìwu  danh  đội ngũ
356 屯  tún  động  tích trữ
357 吞噬  tūnshì  động  nuốt chửng
358 拖延  tuōyán  động  trì hoãn
359 蜕化  tuìhuà  động  thoái hóa
360 椭圆  tuǒyuán  danh  hình bầu dục
361 恶化  èhuà  động  tồi tệ hơn
362 遏制  èzhì  động  kiềm chế
363 恩怨  ēnyuàn  danh  ân oán
364 而已  éryǐ  trợ  mà thôi
365 耳闻目睹  ěr wén mù dǔ  cụm  tai nghe mắt thấy
366 二氧化碳  èryǎnghuàtàn  danh  CO2
367 发动  fādòng  động  phát động
368 发愤  fāfèn  động  quyết tâm
369 发行  fāxíng  động  phát hành
370 发扬  fāyáng  động  phát huy
371 繁华  fánhuá  tính  phồn hoa
372 繁忙  fánmáng  tính  bận rộn
373 凡是  fánshì  đại  hễ là
374 反驳  fǎnbó  động  phản bác
375 反差  fǎnchā  danh  sự tương phản
376 反弹  fǎntán  động  phản hồi, bật lại
377 反问  fǎnwèn  động  hỏi vặn
378 反映  fǎnyìng  (đã học HSK5)
379 范畴  fànchóu  danh  phạm trù
380 贩卖  fànmài  động  buôn bán
381 泛滥  fànlàn  động  tràn lan
382 方位  fāngwèi  danh  phương vị
383 方针  fāngzhēn  danh  phương châm
384 防御  fángyù  động  phòng ngự
385 防治  fángzhì  động  phòng và trị
386 纺织  fǎngzhī  động  dệt may
387 放大  fàngdà  động  phóng đại
388 辐射  fúshè  danh  bức xạ
389 非法  fēifǎ  tính  bất hợp pháp
390 废除  fèichú  động  bãi bỏ
391 废寝忘食  fèiqǐn wàngshí  cụm  quên ăn quên ngủ
392 沸腾  fèiténg  động  sôi sùng sục
393 分辨  fēnbiàn  động  phân biệt
394 分层  fēncéng  động  phân tầng
395 分裂  fēnliè  động  phân liệt
396 分泌  fēnmì  động  bài tiết
397 分歧  fēnqí  danh  bất đồng
398 分散  fēnsàn  động  phân tán
399 分秒必争  fēnmiǎo bìzhēng  cụm  chạy đua với thời gian
400 分摊  fēntān  động  chia sẻ chi phí
401 分外  fènwài  phó  đặc biệt
402 纷争  fēnzēng  danh  tranh chấp
403 焚烧  fénshāo  động  đốt cháy
404 奋发  fènfā  động  phấn chấn
405 奋力  fènlì  động  dốc sức
406 愤慨  fènkǎi  tính  phẫn nộ
407 丰碑  fēngbēi  danh  bia kỷ niệm
408 丰收  fēngshōu  động  được mùa
409 风暴  fēngbào  danh  bão tố
410 风趣  fēngqù  tính  hài hước
411 风土人情  fēngtǔ rénqíng  cụm  phong tục tập quán
412 风云  fēngyún  danh  thời thế
413 缝隙  fèngxì  danh  khe hở
414 奉献  fèngxiàn  động  cống hiến
415 否决  fǒujué  động  phủ quyết
416 敷衍  fūyǎn  động  làm cho có lệ
417 服从  fúcóng  động  phục tùng
418 俘虏  fúlǔ  danh  tù binh
419 符号  fúhào  danh  kí hiệu
420 幅度  fúdù  danh  biên độ
421 辐射  fúshè  (lặp lại - bỏ)
422 福利  fúlì  danh  phúc lợi
423 抚摸  fǔmō  động  vuốt ve
424 腐烂  fǔlàn  động  thối rữa
425 腐蚀  fǔshí  động  ăn mòn
426 腐朽  fǔxiǔ  tính  hủ bại
427 辅助  fǔzhù  động  hỗ trợ
428 腹泻  fùxiè  động  tiêu chảy
429 负荷  fùhè  danh  gánh nặng, tải trọng
430 附件  fùjiàn  danh  phụ lục, đính kèm
431 副  fù  lượng, tính  phó, bộ
432 赋予  fùyǔ  động  giao cho
433 复苏  fùsū  động  hồi phục
434 覆盖  fùgài  động  bao phủ
435 改观  gǎiguān  động  thay đổi bộ mặt
436 改进  gǎijìn  (đã học HSK5)
437 改良  gǎiliáng  động  cải tiến
438 盖章  gàizhāng  động  đóng dấu
439 概括  gàikuò  (đã học HSK5)
440 概览  gàilǎn  danh  tổng quan
441 尴尬  gāngà  tính  lúng túng
442 肝脏  gānzàng  danh  gan
443 甘心  gānxīn  động  cam tâm
444 杆儿  gǎnr  danh  cán, gậy
445 感慨  gǎnkǎi  động  cảm khái
446 感染  gǎnrǎn  động  lây nhiễm
447 刚毅  gāngyì  tính  cương nghị
448 高超  gāochāo  tính  cao siêu
449 高潮  gāocháo  danh  cao trào
450 高峰  gāofēng  danh  đỉnh cao
451 高明  gāomíng  tính  sáng suốt
452 高尚  gāoshàng  tính  cao thượng
453 高涨  gāozhǎng  động  lên cao (cảm xúc)
454 告诫  gàojiè  động  cảnh báo
455 割舍  gēshě  động  từ bỏ
456 搁  gē  động  đặt, để
457 疙瘩  gēda  danh  u, cục
458 个人  gèrén  (đã học HSK5)
459 格局  géjú  danh  cục diện
460 格式  géshì  danh  định dạng
461 隔阂  géhé  danh  ngăn cách
462 给予  jǐyǔ  động  cho, ban cho
463 根源  gēnyuán  danh  nguồn gốc
464 跟前  gēnqián  danh  trước mắt
465 跟随  gēnsuí  động  đi theo
466 耕地  gēngdì  danh  đất canh tác
467 更新  gēngxīn  động  cập nhật
468 工艺  gōngyì  danh  công nghệ, kỹ nghệ
469 公道  gōngdao  tính  công đạo
470 公关  gōngguān  danh  quan hệ công chúng
471 公路  gōnglù  danh  đường quốc lộ
472 公然  gōngrán  phó  công khai
473 公文  gōngwén  danh  công văn
474 公正  gōngzhèng  tính  công chính
475 供不应求  gōngbù yìngqiú  cụm  cung không đủ cầu
476 供给  gōngjǐ  động  cung cấp
477 巩固  gǒnggù  động  củng cố
478 拱  gǒng  động  chắp tay, đẩy
479 钩子  gōuzi  danh  cái móc
480 构思  gòusī  động  lên ý tưởng
481 孤立  gūlì  tính  cô lập
482 姑且  gūqiě  phó  tạm thời
483 古董  gǔdǒng  danh  đồ cổ
484 股东  gǔdōng  danh  cổ đông
485 鼓动  gǔdòng  động  xúi giục
486 固执  gùzhí  tính  bảo thủ
487 顾虑  gùlǜ  danh, động  lo lắng
488 顾问  gùwèn  danh  cố vấn
489 固然  gùrán  liên  tất nhiên
490 雇佣  gùyōng  động  thuê mướn
491 刮风  guāfēng  động  gió thổi
492 挂钩  guàgōu  động  móc nối
493 乖巧  guāiqiǎo  tính  ngoan ngoãn
494 怪僻  guàipì  tính  kỳ quặc
495 关怀  guānhuái  động  quan tâm
496 关键  guānjiàn  (đã học HSK5)
497 关联  guānlián  động  liên kết
498 观光  guānguāng  động  tham quan
499 贯彻  guànchè  động  quán triệt
500 灌溉  guàngài  động  tưới tiêu
501 惯例  guànlì  danh  thông lệ
502 光辉  guānghuī  tính  huy hoàng
503 光芒  guāngmáng  danh  ánh sáng
504 光荣  guāngróng  tính  vinh quang
505 归根到底  guīgēn dàodǐ  cụm  suy cho cùng
506 规范  guīfàn  tính, động  quy phạm, chuẩn hóa
507 规格  guīgé  danh  quy cách
508 规划  guīhuà  động, danh  quy hoạch
509 归还  guīhuán  động  hoàn trả
510 归纳  guīnà  động  quy nạp
511 轨道  guǐdào  danh  quỹ đạo
512 诡计  guǐjì  danh  quỷ kế
513 柜子  guìzi  danh  tủ
514 跪  guì  động  quỳ
515 滚烫  gǔntàng  tính  nóng bỏng
516 棍棒  gùnbàng  danh  gậy gộc
517 国防  guófáng  danh  quốc phòng
518 国务院  guówùyuàn  danh  Quốc vụ viện
519 果断  guǒduàn  tính  quyết đoán
520 过度  guòdù  tính  quá mức
521 过渡  guòdù  động  quá độ
522 过奖  guòjiǎng  động  khen quá lời
523 过滤  guòlǜ  động  lọc
524 过失  guòshī  danh  sai lầm
525 过问  guòwèn  động  hỏi han, nhúng tay
526 海拔  hǎibá  danh  độ cao (so với mực nước biển)
527 海滨  hǎibīn  danh  bờ biển
528 含糊  hánhú  tính  mập mờ
529 含义  hányì  danh  hàm ý
530 寒暄  hánxuān  động  xã giao
531 罕见  hǎnjiàn  tính  hiếm thấy
532 捍卫  hànwèi  động  bảo vệ
533 航空  hángkōng  danh  hàng không
534 航行  hángxíng  động  đi biển, bay
535 耗费  hàofèi  động  tiêu tốn
536 合并  hébìng  động  hợp nhất
537 合成  héchéng  động  tổng hợp
538 合伙  héhuǒ  động  hợp tác
539 合理  hélǐ  (đã học HSK5)
540 合算  hésuàn  tính  có lợi, đáng giá
541 呵护  hēhù  động  chăm sóc
542 黑客  hēikè  danh  hacker
543 痕迹  hénjì  danh  vết tích
544 狠心  hěnxīn  tính  tàn nhẫn
545 恨不得  hènbude  cụm  ước gì được ngay
546 哼  hēng  thán  hừ
547 哄  hōng  động  dỗ (trẻ con)
548 烘干  hōnggān  động  sấy khô
549 宏观  hóngguān  tính  vĩ mô
550 宏伟  hóngwěi  tính  hùng vĩ
551 洪水  hóngshuǐ  danh  lũ lụt
552 喉咙  hóulóng  danh  cổ họng
553 后顾之忧  hòugù zhīyōu  cụm  mối lo lắng phía sau
554 后勤  hòuqín  danh  hậu cần
555 候选人  hòuxuǎnrén  danh  ứng cử viên
556 呼吁  hūyù  động  kêu gọi
557 忽略  hūlüè  động  bỏ qua
558 胡乱  húluàn  phó  bừa bãi
559 湖泊  húpō  danh  hồ
560 互相  hùxiāng  (đã học HSK5)
561 护照  hùzhào  danh  hộ chiếu
562 互惠互利  hùhuì hùlì  cụm  cùng có lợi
563 花瓣  huābàn  danh  cánh hoa
564 花蕾  huālěi  danh  nụ hoa
565 华丽  huálì  tính  hoa lệ
566 化肥  huàféi  danh  phân hóa học
567 化石  huàshí  danh  hóa thạch
568 化妆  huàzhuāng  động  trang điểm
569 划时代  huàshídài  tính  mang tính thời đại
570 画蛇添足  huàshé tiānzú  cụm  vẽ rắn thêm chân
571 环节  huánjié  danh  mắt xích
572 缓和  huǎnhé  động  xoa dịu
573 患者  huànzhě  danh  bệnh nhân
574 荒废  huāngfèi  động  hoang phế
575 荒凉  huāngliáng  tính  hoang vắng
576 荒谬  huāngmiù  tính  hoang đường
577 慌张  huāngzhāng  (đã học HSK5)
578 皇冠  huángguān  danh  vương miện
579 黄昏  huánghūn  danh  hoàng hôn
580 辉煌  huīhuáng  tính  huy hoàng
581 回报  huíbào  động, danh  đáp lại, lợi nhuận
582 回避  huíbì  động  né tránh
583 回收  huíshōu  động  thu hồi
584 回旋  huíxuán  động  xoay vòng
585 悔恨  huǐhèn  động  hối hận
586 毁灭  huǐmiè  động  hủy diệt
587 会晤  huìwù  động  gặp gỡ (trang trọng)
588 汇率  huìlǜ  (đã học HSK5)
589 贿赂  huìlù  động  hối lộ
590 昏迷  hūnmí  động  hôn mê
591 荤  hūn  tính  có thịt
592 浑身  húnshēn  danh  toàn thân
593 混合  hùnhé  động  hỗn hợp
594 混乱  hùnluàn  tính  hỗn loạn
595 混浊  hùnzhuó  tính  đục
596 活该  huógāi  tính  đáng đời
597 活力  huólì  danh  sức sống
598 火箭  huǒjiàn  danh  tên lửa
599 火药  huǒyào  danh  thuốc súng
600 货币  huòbì  danh  tiền tệ
601 活路  huólù  danh  đường sống
602 伙伴  huǒbàn  (đã học HSK5)
603 基本  jīběn  (đã học HSK5)
604 基地  jīdì  danh  căn cứ
605 基金  jījīn  danh  quỹ tiền
606 基因  jīyīn  danh  gene
607 激昂  jī'áng  tính  sôi nổi
608 激光  jīguāng  danh  tia laser
609 激励  jīlì  động  khích lệ
610 激情  jīqíng  danh  sự nhiệt huyết
611 讥笑  jīxiào  động  chế nhạo
612 饥饿  jī'è  tính  đói
613 极度  jídù  phó  cực độ
614 极限  jíxiàn  danh  giới hạn
615 即便  jíbiàn  liên  cho dù
616 即将  jíjiāng  phó  sắp sửa
617 寄托  jìtuō  động  gửi gắm
618 迹象  jìxiàng  danh  dấu hiệu
619 记录  jìlù  (đã học HSK5)
620 记载  jìzǎi  động  ghi chép
621 寂静  jìjìng  tính  tĩnh mịch
622 加工  jiāgōng  động  gia công
623 加剧  jiājù  động  làm trầm trọng thêm
624 佳肴  jiāyáo  danh  món ăn ngon
625 架子  jiàzi  danh  giá đỡ, điệu bộ
626 嫁祸  jiàhuò  động  đổ tội
627 间谍  jiàndié  danh  gián điệp
628 间隔  jiàngé  danh  khoảng cách
629 见多识广  jiànduō shìguǎng  cụm  hiểu rộng biết nhiều
630 见义勇为  jiànyì yǒngwéi  cụm  thấy việc nghĩa hăng hái làm
631 间隙  jiànxì  danh  khe hở
632 坚定  jiāndìng  tính  kiên định
633 坚固  jiāngù  tính  kiên cố
634 艰苦  jiānkǔ  (đã học HSK5)
635 兼并  jiānbìng  động  sáp nhập
636 剪彩  jiǎncǎi  động  cắt băng khánh thành
637 检讨  jiǎntǎo  động  kiểm điểm
638 检验  jiǎnyàn  động  kiểm tra
639 简陋  jiǎnlòu  tính  đơn giản, tồi tàn
640 简约  jiǎnyuē  tính  giản dị
641 舰艇  jiàntǐng  danh  tàu chiến
642 见解  jiànjiě  danh  kiến giải
643 建筑  jiànzhù  (đã học HSK5)
644 借鉴  jièjiàn  động  học hỏi, tham khảo
645 戒备  jièbèi  động  cảnh giác
646 借口  jièkǒu  (đã học HSK5)
647 金属  jīnshǔ  (đã học HSK5)
648 紧迫  jǐnpò  tính  cấp bách
649 锦上添花  jǐnshàng tiānhuā  cụm  gấm thêm hoa
650 晋升  jìnshēng  động  thăng chức
651 谨慎  jǐnshèn  (đã học HSK5)
652 浸泡  jìnpào  động  ngâm
653 禁锢  jìngù  động  giam cầm
654 经费  jīngfèi  danh  kinh phí
655 惊动  jīngdòng  động  làm kinh động
656 惊慌  jīnghuāng  tính  hoảng sợ
657 惊奇  jīngqí  tính  ngạc nhiên
658 惊讶  jīngyà  tính  kinh ngạc
659 鲸鱼  jīngyú  danh  cá voi
660 经纬度  jīngwěidù  danh  kinh vĩ độ
661 惊心动魄  jīngxīn dòngpò  cụm  kinh tâm động phách
662 井井有条  jǐngjǐng yǒutiáo  cụm  ngăn nắp
663 颈椎  jǐngzhuī  danh  đốt sống cổ
664 敬礼  jìnglǐ  động  chào
665 敬业  jìngyè  tính  tận tụy với công việc
666 静止  jìngzhǐ  động  đứng yên
667 纠纷  jiūfēn  danh  tranh chấp
668 纠正  jiūzhèng  động  uốn nắn
669 酒精  jiǔjīng  danh  cồn
670 就职  jiùzhí  động  nhậm chức
671 就绪  jiùxù  động  sẵn sàng
672 救援  jiùyuán  động  cứu viện
673 居心叵测  jūxīn pǒcè  cụm  âm mưu khó lường
674 居民  jūmín  danh  cư dân
675 居住  jūzhù  động  cư trú
676 拘留  jūliú  động  tạm giữ
677 鞠躬  jūgōng  động  cúi chào
678 局部  júbù  danh  cục bộ
679 局势  júshì  danh  cục diện
680 局面  júmiàn  danh  cục diện
681 局限  júxiàn  động  hạn chế
682 咀嚼  jǔjué  động  nhai
683 沮丧  jǔsàng  tính  nản lòng
684 举动  jǔdòng  danh  cử chỉ
685 举世闻名  jǔshì wénmíng  cụm  nổi tiếng thế giới
686 举足轻重  jǔzú qīngzhòng  cụm  có tầm quan trọng lớn
687 聚精会神  jùjīng huìshén  cụm  tập trung cao độ
688 拒绝  jùjué  (đã học HSK5)
689 觉悟  juéwù  danh  giác ngộ
690 绝对  juéduì  (đã học HSK5)
691 军舰  jūnjiàn  danh  tàu chiến
692 均  jūn  phó  đều
693 均衡  jūnhéng  tính  cân bằng
694 峻峭  jùnqiào  tính  dốc đứng
695 卡通  kǎtōng  danh  hoạt hình
696 开采  kāicǎi  động  khai thác
697 开拓  kāituò  động  mở mang
698 开除  kāichú  động  đuổi việc
699 开展  kāizhǎn  động  triển khai
700 慨叹  kǎntàn  động  cảm thán
701 刊登  kāndēng  động  đăng báo
702 勘探  kāntàn  động  thăm dò
703 看管  kānguǎn  động  trông coi
704 慷慨  kāngkǎi  tính  hào phóng
705 扛  káng  động  vác
706 抗议  kàngyì  động, danh  kháng nghị
707 考察  kǎochá  động  khảo sát
708 考古  kǎogǔ  động  khảo cổ
709 考验  kǎoyàn  động, danh  thử thách
710 磕  kē  động  gõ, va
711 颗  kē  (đã học HSK5)
712 颗粒  kēlì  danh  hạt
713 可观  kěguān  tính  đáng kể
714 课题  kètí  danh  đề tài
715 肯  kěn  động  đồng ý
716 啃  kěn  động  gặm
717 坑  kēng  danh  hố
718 空洞  kōngdòng  tính  trống rỗng
719 空前绝后  kōngqián juéhòu  cụm  độc nhất vô nhị
720 恐吓  kǒnghè  động  đe dọa
721 恐惧  kǒngjù  danh  sự sợ hãi
722 窟窿  kūlong  danh  lỗ hổng
723 枯萎  kūwěi  động  héo
724 枯燥  kūzào  tính  khô khan
725 苦涩  kǔsè  tính  đắng chát
726 挎  kuà  động  khoác (tay)
727 跨越  kuàyuè  động  vượt qua
728 快活  kuàihuó  tính  vui vẻ
729 宽敞  kuānchang  tính  rộng rãi
730 宽容  kuānróng  tính  bao dung
731 款待  kuǎndài  động  chiêu đãi
732 狂风暴雨  kuángfēng bàoyǔ  cụm  bão tố
733 框架  kuàngjià  danh  khung
734 矿产  kuàngchǎn  danh  khoáng sản
735 亏待  kuīdài  động  đối xử tệ
736 亏损  kuīsǔn  động  thua lỗ
737 捆绑  kǔnbǎng  động  trói buộc
738 扩充  kuòchōng  động  mở rộng
739 扩散  kuòsàn  động  khuếch tán
740 扩张  kuòzhāng  động  bành trướng
741 喇叭  lǎba  danh  loa
742 蜡烛  làzhú  danh  nến
743 腊月  làyuè  danh  tháng chạp
744 来历  láilì  danh  lai lịch
745 来源  láiyuán  danh  nguồn gốc
746 栏目  lánmù  danh  chuyên mục
747 懒惰  lǎnduò  tính  lười biếng
748 狼狈  lángbèi  tính  lúng túng, chật vật
749 浪潮  làngcháo  danh  làn sóng
750 浪漫  làngmàn  (đã học HSK5)
751 捞  lāo  động  vớt
752 牢骚  láosāo  danh  lời than vãn
753 老练  lǎoliàn  tính  lão luyện
754 劳驾  láojià  (đã học HSK5)
755 勒索  lèsuǒ  động  tống tiền
756 雷达  léidá  danh  radar
757 累计  lěijì  động  tích lũy
758 蕾  lěi  danh  nụ
759 冷落  lěngluò  động  ghẻ lạnh
760 冷门  lěngmén  tính  ít người chú ý
761 冷却  lěngquè  động  làm nguội
762 理睬  lǐcǎi  động  để ý
763 理所当然  lǐsuǒ dāngrán  cụm  đương nhiên là vậy
764 理性  lǐxìng  tính  lý trí
765 立体  lìtǐ  danh  ba chiều
766 立足  lìzú  động  đứng chân
767 力所能及  lìsuǒ néngjí  cụm  trong khả năng
768 历年  lìnián  danh  các năm qua
769 历程  lìchéng  danh  lịch trình
770 历来  lìlái  phó  từ xưa đến nay
771 隶属  lìshǔ  động  trực thuộc
772 利益  lìyì  (đã học HSK5)
773 联动  liándòng  động  liên động
774 连同  liántóng  giới  cùng với
775 连续  liánxù  (đã học HSK5)
776 联想  liánxiǎng  động  liên tưởng
777 廉洁  liánjié  tính  liêm khiết
778 炼  liàn  động  luyện
779 粮食  liángshi  (đã học HSK5)
780 良心  liángxīn  danh  lương tâm
781 量力而行  liànglì ér xíng  cụm  lượng sức mà làm
782 嘹亮  liáoliàng  tính  vang dội
783 辽阔  liáokuò  tính  mênh mông
784 猎人  lièrén  danh  thợ săn
785 临近  línjìn  động  sát gần
786 琳琅满目  línláng mǎnmù  cụm  hoa mắt vì đồ đẹp
787 磷  lín  danh  phosphorus
788 灵活  línghuó  (đã học HSK5)
789 凌晨  língchén  danh  rạng sáng
790 伶俐  línglì  tính  thông minh
791 零星  língxīng  tính  lác đác
792 领会  lǐnghuì  động  lĩnh hội
793 领事馆  lǐngshìguǎn  danh  lãnh sự quán
794 领土  lǐngtǔ  danh  lãnh thổ
795 留恋  liúliàn  động  lưu luyến
796 流失  liúshī  động  thất thoát
797 漏洞  lòudòng  danh  lỗ hổng
798 芦苇  lúwěi  danh  cây lau
799 炉子  lúzi  danh  cái lò
800 陆运  lùyùn  danh  vận tải đường bộ
801 录用  lùyòng  động  tuyển dụng
802 轮廓  lúnkuò  danh  đường nét
803 论证  lùnzhèng  động  luận chứng
804 啰唆  luōsuo  tính  dài dòng
805 逻辑  luóji  (đã học HSK5)
806 落成  luòchéng  động  hoàn thành
807 落实  luòshí  động  thực thi
808 蔓延  mànyán  động  lan rộng
809 漫长  màncháng  tính  đằng đẵng
810 盲目  mángmù  tính  mù quáng
811 茂盛  màoshèng  tính  tươi tốt
812 冒充  màochōng  động  mạo nhận
813 冒犯  màofàn  động  xúc phạm
814 贸然  màorán  phó  liều lĩnh
815 媒体  méitǐ  danh  truyền thông
816 枚  méi  lượng  chiếc
817 美满  měimǎn  tính  viên mãn
818 萌芽  méngyá  danh  mầm mống
819 蒙昧  méngmèi  tính  mông muội
820 弥补  míbǔ  động  bù đắp
821 弥漫  mímàn  động  tràn ngập
822 迷信  míxìn  danh  mê tín
823 米  mǐ  danh  gạo
824 密度  mìdù  danh  mật độ
825 密封  mìfēng  động  niêm phong
826 绵延  miányán  động  kéo dài
827 免得  miǎnde  liên  để tránh
828 免疫  miǎnyì  danh  miễn dịch
829 面目  miànmù  danh  diện mạo
830 面子  miànzi  danh  thể diện
831 描绘  miáohuì  động  miêu tả
832 藐视  miǎoshì  động  khinh thường
833 灭绝  mièjué  động  diệt vong
834 民间  mínjiān  danh  dân gian
835 民意  mínyì  danh  ý nguyện nhân dân
836 明辨是非  míngbiàn shìfēi  cụm  phân biệt đúng sai
837 明目张胆  míngmù zhāngdǎn  cụm  ngang nhiên
838 铭刻  míngkè  động  khắc ghi
839 莫名其妙  mòmíng qímiào  cụm  không thể hiểu nổi
840 磨合  móhé  động  làm quen, hợp tác
841 磨练  móliàn  động  rèn luyện
842 魔鬼  móguǐ  danh  ác quỷ
843 模样  múyàng  danh  dáng vẻ
844 模仿  mófǎng  (đã học HSK5)
845 谋求  móuqiú  động  tìm kiếm
846 墨水  mòshuǐ  danh  mực
847 默契  mòqì  danh  sự ăn ý
848 默默  mòmò  phó  âm thầm
849 那末  nàme  đại  vậy thì
850 乃  nǎi  liên  là
851 耐心  nàixīn  (đã học HSK5)
852 南辕北辙  nányuán běizhé  cụm  làm trái với ý định
853 难堪  nánkān  tính  khó xử
854 难免  nánmiǎn  phó  khó tránh khỏi
855 脑海  nǎohǎi  danh  tâm trí
856 内涵  nèihán  danh  hàm ý
857 内幕  nèimù  danh  nội tình
858 哪怕  nǎpà  (đã học HSK5)
859 难免  nánmiǎn  (lặp lại - bỏ)
860 能耐  néngnài  danh  năng lực
861 泥鳅  níqiū  danh  con trạch
862 拟定  nǐdìng  động  soạn thảo
863 逆境  nìjìng  danh  nghịch cảnh
864 溺爱  nì'ài  động  nuông chiều
865 捏  niē  động  nhéo
866 凝固  nínggù  động  đông đặc
867 凝聚  níngjù  động  kết tụ
868 宁可  nìngkě  (đã học HSK5)
869 拧  nǐng  động  vặn
870 扭转  niǔzhuǎn  động  xoay chuyển
871 农作物  nóngzuòwù  danh  nông sản
872 浓厚  nónghòu  tính  đậm đà
873 虐待  nüèdài  động  ngược đãi
874 疟疾  nüèji  danh  bệnh sốt rét
875 挪  nuó  động  di chuyển
876 殴打  ōudǎ  động  đánh đập
877 呕吐  ǒutù  động  nôn mửa
878 偶像  ǒuxiàng  danh  thần tượng
879 趴  pā  động  nằm sấp
880 拍案叫绝  pāi'àn jiàojué  cụm  vỗ tay tán thưởng
881 徘徊  páihuái  động  đi lại quanh quẩn
882 派别  pàibié  danh  phe phái
883 派遣  pàiqiǎn  động  phái cử
884 攀登  pāndēng  động  leo trèo
885 盘旋  pánxuán  động  lượn vòng
886 盼望  pànwàng  (đã học HSK5)
887 判决  pànjué  danh, động  phán quyết
888 庞大  pángdà  tính  to lớn
889 旁观  pángguān  động  bàng quan
890 抛弃  pāoqì  động  vứt bỏ
891 泡  pào  động  ngâm
892 胚胎  pēitāi  danh  phôi thai
893 陪伴  péibàn  động  đồng hành
894 赔偿  péicháng  (đã học HSK5)
895 配备  pèibèi  động  trang bị
896 喷洒  pēnsǎ  động  phun
897 盆地  péndì  danh  lòng chảo
898 膨胀  péngzhàng  động  bành trướng
899 偏见  piānjiàn  danh  thành kiến
900 偏袒  piāntǎn  động  bao che
901 片刻  piànkè  danh  chốc lát
902 漂浮  piāofú  động  trôi nổi
903 飘扬  piāoyáng  động  bay phấp phới
904 拼搏  pīnbó  động  nỗ lực hết mình
905 拼凑  pīncòu  động  chắp vá
906 贫乏  pínfá  tính  nghèo nàn
907 频繁  pínfán  phó  thường xuyên
908 频率  pínlǜ  danh  tần suất
909 品德  pǐndé  danh  phẩm đức
910 品位  pǐnwèi  danh  gu thẩm mỹ
911 平和  pínghé  tính  ôn hòa
912 平面  píngmiàn  danh  mặt phẳng
913 平添  píngtiān  động  tăng thêm
914 评估  pínggū  động  đánh giá
915 评论  pínglùn  động, danh  bình luận
916 凭据  píngjù  danh  bằng chứng
917 屏幕  píngmù  danh  màn hình
918 屏蔽  píngbì  động  che chắn
919 坡  pō  danh  dốc
920 泼  pō  động  tạt
921 颇  pō  phó  khá
922 迫不及待  pòbù jídài  cụm  không thể chờ đợi
923 迫使  pòshǐ  động  ép buộc
924 魄力  pòlì  danh  bản lĩnh
925 朴实  pǔshí  tính  chất phác
926 普及  pǔjí  động  phổ cập
927 谱写  pǔxiě  động  viết (nhạc)
928 恰当  qiàdàng  tính  thích đáng
929 恰到好处  qiàdào hǎochù  cụm  vừa vặn
930 恰好  qiàhǎo  phó  vừa đúng
931 洽谈  qiàtán  động  thương thảo
932 谦逊  qiānxùn  tính  khiêm tốn
933 牵制  qiānzhì  động  kiềm chế
934 签署  qiānshǔ  động  ký kết
935 迁就  qiānjiù  động  nhượng bộ
936 迁移  qiānyí  động  di chuyển
937 潜伏  qiánfú  động  tiềm ẩn
938 潜力  qiánlì  danh  tiềm lực
939 潜水  qiánshuǐ  động  lặn
940 潜移默化  qiányí mòhuà  cụm  ảnh hưởng ngầm
941 前提  qiántí  danh  tiền đề
942 强制  qiángzhì  động  cưỡng chế
943 强迫  qiángpò  động  ép buộc
944 抢劫  qiǎngjié  động  cướp bóc
945 抢救  qiǎngjiù  động  cấp cứu
946 翘  qiào  động  vểnh lên
947 巧妙  qiǎomiào  (đã học HSK5)
948 窍门  qiàomén  danh  bí quyết
949 锲而不舍  qiè'ér bùshě  cụm  kiên trì không bỏ cuộc
950 亲密  qīnmì  tính  thân thiết
951 勤俭  qínjiǎn  tính  cần kiệm
952 勤劳  qínláo  tính  cần cù
953 倾听  qīngtīng  động  lắng nghe
954 倾向  qīngxiàng  danh, động  khuynh hướng
955 倾斜  qīngxié  động  nghiêng
956 清澈  qīngchè  tính  trong vắt
957 清除  qīngchú  động  loại bỏ
958 清理  qīnglǐ  động  dọn dẹp
959 清醒  qīngxǐng  tính  tỉnh táo
960 清真  qīngzhēn  tính  Halal (Hồi giáo)
961 情报  qíngbào  danh  tình báo
962 情操  qíngcāo  danh  tình cảm
963 情理  qínglǐ  danh  lý lẽ
964 晴朗  qínglǎng  tính  trong xanh
965 丘陵  qiūlíng  danh  đồi núi
966 囚犯  qiúfàn  danh  tù nhân
967 屈服  qūfú  động  khuất phục
968 驱逐  qūzhú  động  trục xuất
969 曲折  qūzhé  tính  quanh co
970 渠道  qúdào  danh  kênh dẫn, đường lối
971 屈就  qūjiù  động  nhượng bộ
972 缺口  quēkǒu  danh  khe hở
973 缺席  quēxí  động  vắng mặt
974 缺陷  quēxiàn  danh  khiếm khuyết
975 确立  quèlì  động  xác lập
976 确切  quèqiè  tính  chính xác
977 燃放  ránfàng  động  đốt (pháo)
978 染  rǎn  động  nhuộm
979 让步  ràngbù  động  nhượng bộ
980 饶恕  ráoshù  động  tha thứ
981 扰乱  rǎoluàn  động  quấy rối
982 热诚  rèchéng  tính  chân thành
983 惹祸  rěhuò  động  gây họa
984 热泪盈眶  rèlèi yíngkuàng  cụm  nước mắt đầm đìa
985 人格  réngé  danh  nhân cách
986 人工  réngōng  danh  nhân tạo
987 人迹罕至  rénjì hǎnzhì  cụm  nơi hoang vắng
988 人士  rénshì  danh  nhân sĩ
989 韧性  rènxìng  danh  độ bền, sự kiên trì
990 容貌  róngmào  danh  diện mạo
991 容纳  róngnà  động  chứa đựng
992 容忍  róngrěn  động  dung thứ
993 荣誉  róngyù  (đã học HSK5)
994 揉  róu  động  vò, xoa
995 柔和  róuhé  tính  dịu dàng
996 软弱  ruǎnruò  tính  yếu ớt
997 瑞雪  ruìxuě  danh  tuyết lành
998 润滑  rùnhuá  động  bôi trơn
999 撒谎  sāhuǎng  động  nói dối
1000 腮  sāi  danh  má
1001 散布  sànbù  động  phát tán
1002 散文  sǎnwén  danh  tản văn
1003 丧失  sàngshī  động  đánh mất
1004 骚乱  sāoluàn  danh  bạo loạn
1005 扫视  sǎoshì  động  quét mắt nhìn
1006 嫂子  sǎozi  danh  chị dâu
1007 刹那  chànà  danh  sát na, khoảnh khắc
1008 筛选  shāixuǎn  động  sàng lọc
1009 晒  shài  (đã học HSK5)
1010 山脉  shānmài  danh  dãy núi
1011 擅长  shàncháng  động  giỏi về
1012 擅自  shànzì  phó  tự ý
1013 闪烁  shǎnshuò  động  lấp lánh
1014 扇  shān  động  tát
1015 善罢甘休  shànbà gānxiū  cụm  bỏ qua dễ dàng
1016 上当受骗  shàngdàng shòupiàn  cụm  bị lừa gạt
1017 稍微  shāowēi  (đã học HSK5)
1018 烧毁  shāohuǐ  động  thiêu hủy
1019 哨  shào  danh  còi
1020 奢侈  shēchǐ  tính  xa xỉ
1021 舌头  shétou  danh  cái lưỡi
1022 设立  shèlì  động  thiết lập
1023 设想  shèxiǎng  động, danh  giả tưởng
1024 舍弃  shěqì  động  từ bỏ
1025 摄影师  shèyǐngshī  danh  nhiếp ảnh gia
1026 摄氏度  shèshìdù  danh  độ C
1027 深奥  shēn'ào  tính  sâu xa
1028 深沉  shēnchén  tính  trầm ngâm
1009 深厚  shēnhòu  tính  thâm hậu
1030 深情厚谊  shēnqíng hòuyì  cụm  tình cảm sâu đậm
1031 伸缩  shēnsū  động  co giãn
1032 申报  shēnbào  động  khai báo
1033 呻吟  shēnyín  động  rên rỉ
1034 神采奕奕  shéncǎi yìyì  cụm  tinh thần phấn chấn
1035 神奇  shénqí  tính  kỳ diệu
1036 神圣  shénshèng  tính  thần thánh
1037 神气  shénqì  tính  hớn hở
1038 审判  shěnpàn  động  xét xử
1039 渗透  shèntòu  động  thấm thía
1040 甚至于  shènzhìyú  liên  thậm chí đến mức
1041 生机勃勃  shēngjī bóbó  cụm  tràn đầy sức sống
1042 生理  shēnglǐ  danh  sinh lý
1043 生态  shēngtài  danh  sinh thái
1044 生肖  shēngxiào  danh  con giáp
1045 生锈  shēngxiù  động  rỉ sét
1046 生涯  shēngyá  danh  sự nghiệp
1047 声明  shēngmíng  động, danh  tuyên bố
1048 生物  shēngwù  danh  sinh vật
1049 盛产  shèngchǎn  động  sản xuất nhiều
1050 盛开  shèngkāi  động  nở rộ
1051 盛情  shèngqíng  danh  tình cảm nồng hậu
1052 盛行  shèngxíng  động  thịnh hành
1053 胜负  shèngfù  danh  thắng thua
1054 尸体  shītǐ  danh  thi thể
1055 失灵  shīlíng  động  hỏng, không nhạy
1056 失望  shīwàng  (đã học HSK5)
1057 失效  shīxiào  động  mất hiệu lực
1058 失踪  shīzōng  động  mất tích
1059 狮子  shīzi  (đã học HSK5)
1060 施加  shījiā  động  áp đặt
1061 施展  shīzhǎn  động  thi triển
1062 拾  shí  động  nhặt
1063 时髦  shímáo  (đã học HSK5)
1064 时事  shíshì  danh  thời sự
1065 实惠  shíhuì  tính  thiết thực
1066 实质  shízhì  danh  bản chất
1067 食物  shíwù  (đã học HSK5)
1068 识别  shíbié  động  nhận diện
1069 石油  shíyóu  danh  dầu mỏ
1070 时光  shíguāng  danh  thời gian
1071 时机  shíjī  danh  cơ hội
1072 实地  shídì  phó  tại chỗ
1073 实行  shíxíng  động  thực hành
1074 实质性  shízhìxìng  tính  mang tính thực chất
1075 拾金不昧  shíjīn bùmèi  cụm  nhặt được của rơi không tham
1076 始终不渝  shǐzhōng bùyú  cụm  trước sau như một
1077 使命  shǐmìng  danh  sứ mệnh
1078 示范  shìfàn  động  thị phạm
1079 示威  shìwēi  động  biểu tình
1080 示意  shìyì  động  ra hiệu
1081 势力  shìlì  danh  thế lực
1082 试图  shìtú  động  cố gắng
1083 试验  shìyàn  danh  thử nghiệm
1084 弑  shì  động  giết (cấp trên)
1085 收购  shōugòu  động  mua lại
1086 收敛  shōuliǎn  động  thu liễm
1087 收益  shōuyì  danh  lợi ích
1088 收缩  shōusuō  động  co lại
1089 收藏  shōucáng  động  sưu tập
1090 筛选  shāixuǎn  (lặp từ - bỏ)
1091 手段  shǒuduàn  danh  thủ đoạn
1092 手工艺品  shǒugōng yìpǐn  danh  đồ thủ công
1093 首饰  shǒushì  danh  trang sức
1094 授课  shòukè  động  giảng bài
1095 书记  shūjì  danh  bí thư
1096 书籍  shūjí  danh  sách vở
1097 舒展  shūzhǎn  động  duỗi ra
1098 疏忽  shūhu  động  lơ đễnh
1099 疏远  shūyuǎn  động  xa cách
1100 束缚  shùfù  động  ràng buộc
1101 数额  shù'é  danh  số tiền
1102 竖  shù  động  dựng đứng
1103 耍  shuǎ  động  chơi, đùa
1104 衰老  shuāilǎo  động  già nua
1105 衰退  shuāituì  động  suy thoái
1106 帅哥  shuàigē  danh  đẹp trai
1107 双边  shuāngbiān  tính  song phương
1108 双方  shuāngfāng  (đã học HSK5)
1109 水利  shuǐlì  danh  thủy lợi
1110 水利  shuǐlì  (lặp từ - bỏ)
1111 水龙头  shuǐlóngtóu  danh  vòi nước
1112 水泄不通  shuǐxiè bùtōng  cụm  kín mít không lối thoát
1113 顺理成章  shùnlǐ chéngzhāng  cụm  hợp lẽ
1114 瞬息万变  shùnxī wànbiàn  cụm  thay đổi nhanh chóng
1115 肆无忌惮  sìwú jìdàn  cụm  ngang ngược
1116 饲养  sìyǎng  động  nuôi dưỡng
1117 搜集  sōují  động  thu thập
1118 搜索  sōusuǒ  động  tìm kiếm
1119 宿舍  sùshè  danh  ký túc xá
1120 诉讼  sùsòng  danh  tố tụng
1121 素养  sùyǎng  danh  tố chất
1122 塑造  sùzào  động  tạo hình
1123 索性  suǒxìng  phó  thà là
1124 掏  tāo  động  lấy ra
1125 滔滔不绝  tāotāo bùjué  cụm  nói liên miên
1126 逃避  táobì  (đã học HSK5)
1127 逃离  táolí  động  trốn thoát
1128 讨伐  tǎofá  động  thảo phạt
1129 特长  tècháng  danh  sở trường
1130 特定  tèdìng  tính  cụ thể
1131 特色  tèsè  (đã học HSK5)
1132 特意  tèyì  phó  đặc biệt
1133 特征  tèzhēng  (đã học HSK5)
1134 提拔  tíbá  (đã học HSK5)
1135 提防  tífáng  động  đề phòng
1136 提炼  tíliàn  (đã học HSK5)
1137 提问  tíwèn  động  đặt câu hỏi
1138 体谅  tǐliàng  động  thông cảm
1139 体面  tǐmiàn  tính  thể diện
1140 体现  tǐxiàn  động  thể hiện
1141 体系  tǐxì  danh  hệ thống
1142 天才  tiāncái  danh  thiên tài
1143 天然  tiānrán  tính  thiên nhiên
1144 天真  tiānzhēn  tính  ngây thơ
1145 调动  tiáodòng  động  điều động
1146 调和  tiáohé  (đã học HSK5)
1147 挑拨  tiǎobō  động  chia rẽ
1148 挑剔  tiāotì  tính  khó tính
1149 条款  tiáokuǎn  danh  điều khoản
1150 条理  tiáolǐ  danh  trình tự
1151 调剂  tiáojì  động  điều tiết
1152 调配  tiáopèi  động  điều phối
1153 调侃  tiáokǎn  động  trêu chọc
1154 调解  tiáojiě  (đã học HSK5)
1155 停泊  tíngbó  động  đỗ (tàu)
1156 停滞  tíngzhì  động  ngưng trệ
1157 挺拔  tǐngbá  tính  cao lớn cứng cáp
1158 通缉  tōngjī  động  truy nã
1159 通俗  tōngsú  tính  phổ biến
1160 通讯  tōngxùn  danh  thông tin liên lạc
1161 通用  tōngyòng  động  thông dụng
1162 同甘共苦  tónggān gòngkǔ  cụm  sướng khổ cùng nhau
1163 同盟  tóngméng  danh  đồng minh
1164 统筹  tǒngchóu  động  tổng hợp lập kế hoạch
1165 统治  tǒngzhì  (đã học HSK5)
1166 痛苦  tòngkǔ  tính  đau khổ
1167 痛彻心扉  tòngchè xīnfēi  cụm  đau thấu tâm can
1168 透彻  tòuchè  tính  thấu đáo
1169 透支  tòuzhī  động  thấu chi
1170 凸现  tūxiàn  động  nổi bật
1171 突击  tūjī  động  tấn công đột ngột
1172 突破  tūpò  động  đột phá
1173 土地  tǔdì  (đã học HSK5)
1174 屠杀  túshā  động  thảm sát
1175 土壤  tǔrǎng  danh  thổ nhưỡng
1176 涂改  túgǎi  động  tẩy xóa
1177 团聚  tuánjù  động  đoàn tụ
1178 推翻  tuīfān  động  lật đổ
1179 推理  tuīlǐ  động  suy luận
1180 推论  tuīlùn  danh  suy luận
1181 推销  tuīxiāo  động  quảng bá bán hàng
1182 颓废  tuífèi  tính  suy đồi
1183 退化  tuìhuà  động  thoái hóa
1184 退缩  tuìsuō  động  lùi bước
1185 脱胎换骨  tuōtāi huàngǔ  cụm  thay da đổi thịt
1186 妥当  tuǒdang  tính  thỏa đáng
1187 拖累  tuōlěi  động  kéo theo, gây phiền
1188 拓宽  tuòkuān  động  mở rộng
1189 挖掘  wājué  (đã học HSK5)
1190 顽固  wángù  tính  ngoan cố
1191 完美  wánměi  tính  hoàn mỹ
1192 完毕  wánbì  động  hoàn tất
1193 完备  wánbèi  tính  đầy đủ
1194 顽强  wánqiáng  tính  kiên cường
1195 挽回  wǎnhuí  động  cứu vãn
1196 蜿蜒  wānyán  động  uốn lượn
1197 宛如  wǎnrú  liên  giống như
1198 玩弄  wánnòng  động  đùa giỡn
1199 玩家  wánjiā  danh  người chơi
1200 汪洋  wāngyáng  danh  biển cả
1201 妄想  wàngxiǎng  động  ảo tưởng
1202 危及  wēijí  động  nguy hiểm đến
1203 危害  wēihài  (đã học HSK5)
1204 巍峨  wēi'é  tính  sừng sững
1205 微薄  wēibó  tính  nhỏ bé
1206 微观  wēiguān  tính  vi mô
1207 威信  wēixìn  danh  uy tín
1208 违章  wéizhāng  động  vi phạm quy định
1209 委任  wěirèn  động  bổ nhiệm
1210 未免  wèimiǎn  phó  hơi quá
1211 畏惧  wèijù  động  sợ hãi
1212 喂养  wèiyǎng  động  chăn nuôi
1213 污染  wūrǎn  (đã học HSK4)
1214 温暖  wēnnuǎn  (đã học HSK5)
1215 温顺  wēnshùn  tính  hiền lành
1216 吻  wěn  động  hôn
1217 稳固  wěngù  tính  vững chắc
1218 稳重  wěnzhòng  tính  điềm đạm
1219 问世  wènshì  động  ra mắt
1220 窝  wō  danh  tổ
1221 污蔑  wūmiè  động  vu khống
1222 诬陷  wūxiàn  (đã học HSK5)
1223 无法无天  wúfǎ wútiān  cụm  vô pháp vô thiên
1224 无精打采  wújīng dǎcǎi  cụm  ủ rũ
1225 无可奈何  wúkě nàihé  cụm  không còn cách nào khác
1226 无能为力  wúnéng wéilì  cụm  bất lực
1227 无微不至  wúwēi bùzhì  cụm  chăm sóc chu đáo
1228 悟  wù  động  giác ngộ
1229 误差  wùchā  danh  sai số
1230 误导  wùdǎo  động  dẫn dắt sai
1231 务实  wùshí  tính  thực tế
1232 物资  wùzī  danh  vật tư
1233 吸取  xīqǔ  (đã học HSK5)
1234 稀薄  xībó  tính  loãng (không khí)
1235 稀疏  xīshū  tính  thưa thớt
1236 牺牲  xīshēng  động  hy sinh
1237 习惯  xíguàn  (đã học HSK2)
1238 喜悦  xǐyuè  tính  vui mừng
1239 细菌  xìjūn  (đã học HSK5)
1240 霞  xiá  danh  ráng mây
1241 遐想  xiáxiǎng  danh  tưởng tượng xa xôi
1242 下旬  xiàxún  danh  hạ tuần
1243 先进  xiānjìn  (đã học HSK5)
1244 纤维  xiānwéi  danh  sợi
1245 掀起  xiānqǐ  động  dấy lên
1246 闲置  xiánzhì  động  bỏ không
1247 贤惠  xiánhuì  tính  hiền thục
1248 嫌疑  xiányí  danh  hiềm nghi
1249 显而易见  xiǎn'ér yìjiàn  cụm  rõ ràng dễ thấy
1250 显著  xiǎnzhù  tính  rõ rệt
1251 现成  xiànchéng  tính  có sẵn
1252 宪法  xiànfǎ  danh  hiến pháp
1253 陷害  xiànhài  động  hãm hại
1254 陷阱  xiànjǐng  danh  cạm bẫy
1255 馅儿  xiànr  danh  nhân (bánh)
1256 相应  xiāngyìng  tính  tương ứng
1257 镶嵌  xiāngqiàn  động  khảm
1258 享受  xiǎngshòu  (đã học HSK5)
1259 项链  xiàngliàn  danh  dây chuyền
1260 香皂  xiāngzào  danh  xà phòng thơm
1261 祥和  xiánghé  tính  an lành
1262 响应  xiǎngyìng  động  hưởng ứng
1263 巷子  xiàngzi  danh  ngõ hẻm
1264 削减  xuējiǎn  động  cắt giảm
1265 肖像  xiàoxiàng  danh  chân dung
1266 笑容  xiàoróng  danh  nụ cười
1267 小心翼翼  xiǎoxīn yìyì  cụm  cẩn thận từng li
1268 协调  xiétiáo  động  điều phối
1269 协议  xiéyì  (đã học HSK5)
1270 协作  xiézuò  động  hợp tác
1271 泄露  xièlù  động  tiết lộ
1272 屑  xiè  danh  vụn
1273 心不在焉  xīnbúzài yān  cụm  lơ đễnh
1274 心得  xīndé  danh  điều tâm đắc
1275 心甘情愿  xīngān qíngyuàn  cụm  tự nguyện
1276 心旷神怡  xīnkuàng shényí  cụm  thư thái
1277 心连心  xīnliánxīn  cụm  tâm đầu ý hợp
1278 心目中  xīnmùzhōng  cụm  trong mắt
1279 心如止水  xīnrú zhǐshuǐ  cụm  tâm tĩnh lặng
1280 新陈代谢  xīnchén dàixiè  cụm  trao đổi chất
1281 辛勤  xīnqín  tính  cần cù
1282 新颖  xīnyǐng  tính  mới lạ
1283 信赖  xìnlài  động  tin tưởng
1284 信用  xìnyòng  danh  tín dụng
1285 兴高采烈  xìnggāo cǎiliè  cụm  hào hứng
1286 兴隆  xīnglóng  tính  phát đạt
1287 刑罚  xíngfá  danh  hình phạt
1288 刑事  xíngshì  danh  hình sự
1289 形态  xíngtài  danh  hình thái
1290 形象  xíngxiàng  (đã học HSK5)
1291 形影不离  xíngyǐng bùlí  cụm  như hình với bóng
1292 性格  xìnggé  (đã học HSK4)
1293 性命  xìngmìng  danh  tính mạng
1294 性能  xìngnéng  danh  tính năng
1295 雄伟  xióngwěi  tính  hùng vĩ
1296 修建  xiūjiàn  động  xây dựng
1297 修正  xiūzhèng  động  sửa đổi
1298 虚伪  xūwěi  tính  giả dối
1299 需求  xūqiú  danh  nhu cầu
1300 续签  xùqiān  động  gia hạn (ký tiếp)
1301 序言  xùyán  danh  lời tựa
1302 宣判  xuānpàn  động  tuyên án
1303 喧哗  xuānhuá  động  ồn ào
1304 炫耀  xuànyào  động  khoe khoang
1305 悬念  xuánniàn  danh  sự hồi hộp, nghi vấn
1306 削弱  xuēruò  động  làm suy yếu
1307 雪上加霜  xuěshàng jiāshuāng  cụm  họa vô đơn chí
1308 循序渐进  xúnxù jiànjìn  cụm  tiến hành từng bước
1309 巡逻  xúnluó  động  tuần tra
1310 逊色  xùnsè  tính  kém cỏi
1311 压迫  yāpò  động  áp bức
1312 压岁钱  yāsuìqián  danh  tiền mừng tuổi
1313 压缩  yāsuō  động  nén, rút ngắn
1314 压制  yāzhì  động  áp chế
1315 亚军  yàjūn  (đã học HSK5)
1316 烟花爆竹  yānhuā bàozhú  danh  pháo hoa pháo nổ
1317 淹没  yānmò  động  nhấn chìm
1318 掩盖  yǎngài  động  che đậy
1319 眼光  yǎnguāng  (đã học HSK5)
1320 眼疾手快  yǎnjí shǒukuài  cụm  nhanh nhẹn
1321 演变  yǎnbiàn  động  biến đổi
1322 演示  yǎnshì  (đã học HSK5)
1323 演奏  yǎnzòu  (đã học HSK5)
1324 厌倦  yànjuàn  động  chán ghét
1325 验证  yànzhèng  (đã học HSK5)
1326 羊毛衫  yángmáoshān  danh  áo len
1327 阳台  yángtái  danh  ban công
1328 遥控  yáokòng  động  điều khiển từ xa
1329 摇晃  yáohuàng  động  lắc lư
1330 摇篮  yáolán  danh  cái nôi
1331 咬文嚼字  yǎowén jiáozì  cụm  chú ý câu chữ quá mức
1332 要不然  yàobùrán  liên  nếu không thì
1333 要素  yàosù  (đã học HSK5)
1334 冶炼  yěliàn  động  luyện kim
1335 野蛮  yěmán  tính  dã man
1336 也许  yěxǔ  (đã học HSK4)
1337 液晶  yèjīng  danh  tinh thể lỏng
1338 叶子  yèzi  (đã học HSK4)
1339 医治  yīzhì  động  chữa trị
1340 依附  yīfù  động  dựa dẫm
1341 依然  yīrán  (đã học HSK5)
1342 依靠  yīkào  (đã học HSK5)
1343 依赖  yīlài  (đã học HSK5)
1344 依托  yītuō  động  dựa vào
1345 依次  yīcì  phó  lần lượt
1346 衣食住行  yīshí zhùxíng  cụm  nhu cầu thiết yếu
1347 一帆风顺  yìfān fēngshùn  cụm  thuận buồm xuôi gió
1348 一举两得  yìjǔ liǎngdé  cụm  nhất cử lưỡng tiện
1349 一落千丈  yíluò qiānzhàng  cụm  sa sút nghiêm trọng
1350 一模一样  yìmú yíyàng  cụm  y hệt
1351 一目了然  yímù liǎorán  cụm  nhìn qua là biết
1352 一年一度  yìnián yídù  cụm  hàng năm
1353 一窍不通  yíqiào bùtōng  cụm  dốt đặc cán mai
1354 一如既往  yìrú jìwǎng  cụm  trước sau như một
1355 一丝不苟  yìsī bùgǒu  cụm  cẩn thận kỹ càng
1356 一团糟  yìtuán zāo  cụm  rối tung rối mù
1357 一言为定  yìyán wéidìng  cụm  giữ lời hứa
1358 一针见血  yìzhēn jiànxiě  cụm  nói trúng tim đen
1359 一知半解  yìzhī bànjiě  cụm  hiểu biết nửa vời
1360 依然故我  yīrán gùwǒ  cụm  vẫn như cũ
1361 亦  yì  phó  cũng
1362 抑制  yìzhì  (đã học HSK5)
1363 翼  yì  danh  cánh
1364 意境  yìjìng  danh  ý cảnh
1365 意图  yìtú  danh  ý đồ
1366 意外  yìwài  tính  ngoài ý muốn
1367 义务  yìwù  (đã học HSK5)
1368 依然  yīrán  (lặp từ - bỏ)
1369 异口同声  yìkǒu tóngshēng  cụm  đồng thanh
1370 异常  yìcháng  (đã học HSK5)
1371 议案  yì'àn  danh  dự án, kiến nghị
1372 溢出  yìchū  động  tràn ra
1373 阴沉  yīnchén  tính  âm u
1374 阴谋  yīnmóu  (đã học HSK5)
1375 隐蔽  yǐnbì  động  ẩn nấp
1376 引导  yǐndǎo  động  hướng dẫn
1377 隐患  yǐnhuàn  (đã học HSK5)
1378 隐瞒  yǐnmán  động  che giấu
1379 隐约  yǐnyuē  tính  mơ hồ
1380 印第安人  yìndì'ān rén  danh  người Indian
1381 印刷  yìnshuā  động  in ấn
1382 英明  yīngmíng  tính  sáng suốt
1383 英雄  yīngxióng  (đã học HSK5)
1384 盈利  yínglì  động  thu lợi nhuận
1385 营救  yíngjiù  động  cứu hộ
1386 营业  yíngyè  động  kinh doanh
1387 萤火虫  yínghuǒchóng  danh  con đom đóm
1388 营销  yíngxiāo  danh  marketing
1389 营养  yíngyǎng  danh  dinh dưỡng
1390 影集  yǐngjí  danh  album ảnh
1391 影响  yǐngxiǎng  (đã học HSK4)
1392 应付  yìngfu  (đã học HSK5)
1393 应有尽有  yīngyǒu jìnyǒu  cụm  cái gì cũng có
1394 硬朗  yìnglǎng  tính  cứng cáp (sức khỏe)
1395 硬性  yìngxìng  tính  cứng nhắc
1396 臃肿  yōngzhǒng  tính  phì nộn
1397 拥护  yōnghù  động  ủng hộ
1398 庸俗  yōngsú  tính  phàm tục
1399 勇于  yǒngyú  động  dũng cảm làm
1400 涌现  yǒngxiàn  động  xuất hiện hàng loạt
1401 优越  yōuyuè  (đã học HSK5)
1402 优先  yōuxiān  động  ưu tiên
1403 优异  yōuyì  tính  ưu tú
1404 优柔寡断  yōuróu guǎduàn  cụm  do dự không quyết
1405 优胜劣汰  yōushèng liètài  cụm  đào thải
1406 幽默  yōumò  (đã học HSK4)
1407 幽雅  yōuyǎ  tính  nhã nhặn
1408 悠久  yōujiǔ  (đã học HSK5)
1409 忧郁  yōuyù  (đã học HSK5)
1410 尤为  yóuwéi  phó  đặc biệt
1411 由此可见  yóucǐ kějiàn  cụm  từ đó có thể thấy
1412 游览  yóulǎn  (đã học HSK5)
1413 游行  yóuxíng  động  diễu hành
1414 邮政  yóuzhèng  danh  bưu chính
1415 犹豫  yóuyù  (đã học HSK5)
1416 有案可查  yǒu'àn kěchá  cụm  có bằng chứng
1417 有口无心  yǒukǒu wúxīn  cụm  lỡ lời không cố ý
1418 有条不紊  yǒutiáo bùwěn  cụm  trật tự ngăn nắp
1419 有效  yǒuxiào  tính  hiệu quả
1420 幼稚  yòuzhì  tính  ấu trĩ
1421 诱惑  yòuhuò  động, danh  cám dỗ
1422 迂回  yūhuí  động  vòng vo
1423 渔民  yúmín  (đã học HSK5)
1424 愚昧  yúmèi  tính  ngu muội
1425 舆论  yúlùn  danh  dư luận
1426 羽毛  yǔmáo  danh  lông vũ
1427 宇宙  yǔzhòu  danh  vũ trụ
1428 预见  yùjiàn  động  dự đoán
1429 预料  yùliào  động  dự tính
1430 预约  yùyuē  động  đặt lịch
1431 阈值  yùzhí  danh  ngưỡng
1432 原谅  yuánliàng  (đã học HSK4)
1433 元首  yuánshǒu  danh  nguyên thủ
1434 圆满  yuánmǎn  (đã học HSK5)
1435 援助  yuánzhù  động  viện trợ
1436 远见  yuǎnjiàn  danh  tầm nhìn xa
1437 远征  yuǎnzhēng  động  viễn chinh
1438 约束  yuēshù  (đã học HSK5)
1439 岳母  yuèmǔ  danh  mẹ vợ
1440 悦耳  yuè'ěr  tính  êm tai
1441 阅历  yuèlì  danh  kinh nghiệm sống
1442 跃进  yuèjìn  động  nhảy vọt
1443 晕车  yùnchē  động  say xe
1444 酝酿  yùnniàng  động  ủ (ý tưởng)
1445 杂技  zájì  danh  xiếc
1446 砸  zá  động  đập
1447 杂质  zázhì  danh  tạp chất
1448 载  zǎi  động  chở
1449 灾难  zāinàn  danh  tai nạn
1450 栽培  zāipéi  động  trồng trọt, đào tạo
1451 暂且  zànqiě  phó  tạm thời
1452 赞叹  zàntàn  động  trầm trồ
1453 赞同  zàntóng  động  tán đồng
1454 遭殃  zāoyāng  động  gặp tai họa
1455 遭遇  zāoyù  động  gặp phải
1456 糟蹋  zāota  động  chà đạp
1457 早晨  zǎochen  danh  buổi sáng
1458 造谣  zàoyáo  động  tung tin đồn
1459 噪音  zàoyīn  danh  tiếng ồn
1460 则  zé  liên  thì
1461 责怪  zéguài  động  trách cứ
1462 责任  zérèn  (đã học HSK5)
1463 贼  zéi  danh  kẻ trộm
1464 增添  zēngtiān  động  tăng thêm
1465 扎实  zhāshi  tính  chắc chắn
1466 诈骗  zhàpiàn  động  lừa đảo
1467 摘要  zhāiyào  danh  tóm tắt
1468 债务  zhàiwù  danh  khoản nợ
1469 瞻仰  zhānyǎng  động  chiêm ngưỡng
1470 粘贴  zhāntiē  động  dán
1471 占卜  zhānbǔ  động  bói toán
1472 战争  zhànzhēng  (đã học HSK5)
1473 占据  zhànjù  động  chiếm giữ
1474 站台  zhàntái  danh  sân ga
1475 张望  zhāngwàng  động  nhìn quanh
1476 章程  zhāngchéng  danh  điều lệ
1477 障碍  zhàng'ài  danh  chướng ngại
1478 招待  zhāodài  (đã học HSK5)
1479 招收  zhāoshōu  động  tuyển sinh
1480 招呼  zhāohu  động  chào hỏi
1481 朝气蓬勃  zhàoqì péngbó  cụm  tràn đầy sức sống
1482 沼泽  zhǎozé  danh  đầm lầy
1483 照料  zhàoliào  động  chăm sóc
1484 照相  zhàoxiàng  động  chụp ảnh
1485 遮蔽  zhēbì  động  che đậy
1486 阵地  zhèndì  danh  trận địa
1487 振奋  zhènfèn  động  phấn chấn
1488 震耳欲聋  zhèn'ěr yùlóng  cụm  điếc tai
1489 震惊  zhènjīng  động  làm chấn động
1490 阵营  zhènyíng  danh  trận doanh
1491 争端  zhēngduān  danh  tranh chấp
1492 争分夺秒  zhēngfēn duómiǎo  cụm  chạy đua với thời gian
1493 争气  zhēngqì  động  phấn đấu cho rạng danh
1494 争先恐后  zhēngxiān kǒnghòu  cụm  tranh nhau
1495 争执  zhēngzhí  động  tranh cãi
1496 征收  zhēngshōu  động  thu (thuế)
1497 整顿  zhěngdùn  động  chỉnh đốn
1498 整体  zhěngtǐ  (đã học HSK5)
1499 正当  zhèngdāng  tính  chính đáng
1500 政策  zhèngcè  (đã học HSK5)
1501 证实  zhèngshí  động  xác thực
1502 证书  zhèngshū  danh  chứng chỉ
1503 证券  zhèngquàn  danh  chứng khoán
1504 症结  zhèngjié  danh  mấu chốt vấn đề
1505 之所以  zhīsuǒyǐ  (đã học HSK5)
1506 执政  zhízhèng  động  cầm quyền
1507 纸张  zhǐzhāng  (đã học HSK5)
1508 知己知彼  zhījǐ zhībǐ  cụm  biết người biết ta
1509 知足常乐  zhīzú chánglè  cụm  biết đủ là vui
1510 指标  zhǐbiāo  danh  chỉ tiêu
1511 指导  zhǐdǎo  động  hướng dẫn
1512 指定  zhǐdìng  động  quy định
1513 指挥  zhǐhuī  (đã học HSK5)
1514 指控  zhǐkòng  động  cáo buộc
1515 指南  zhǐnán  danh  cẩm nang
1516 趾高气扬  zhǐgāo qìyáng  cụm  kiêu ngạo
1517 制裁  zhìcái  động  trừng phạt
1518 制订  zhìdìng  động  xây dựng kế hoạch
1519 制约  zhìyuē  động  ràng buộc
1520 志同道合  zhìtóng dàohé  cụm  cùng chí hướng
1521 志愿者  zhìyuànzhě  (đã học HSK5)
1522 致辞  zhìcí  động  phát biểu
1523 致力  zhìlì  động  nỗ lực
1524 致使  zhìshǐ  động  gây ra
1525 治安  zhì'ān  danh  trật tự trị an
1526 治理  zhìlǐ  động  quản lý
1527 置疑  zhìyí  động  nghi ngờ
1528 中断  zhōngduàn  động  gián đoạn
1529 中立  zhōnglì  danh  trung lập
1530 中旬  zhōngxún  (đã học HSK5)
1531 终身  zhōngshēn  danh  cả đời
1532 肿胀  zhǒngzhàng  động  sưng tấy
1533 重逢  chóngféng  động  gặp lại
1534 重复  chóngfù  (đã học HSK5)
1535 重申  chóngshēn  động  nhấn mạnh lại
1536 重头戏  zhòngtóuxì  danh  phần quan trọng nhất
1537 舟车劳顿  zhōuchē láodùn  cụm  mệt mỏi vì đi lại
1538 周旋  zhōuxuán  động  giao thiệp
1539 皱纹  zhòuwén  (đã học HSK5)
1540 昼夜  zhòuyè  danh  ngày đêm
1541 诸位  zhūwèi  đại  các vị
1542 逐步  zhúbù  phó  từng bước
1543 逐年  zhúnián  phó  hàng năm
1544 主管  zhǔguǎn  (đã học HSK5)
1545 主观  zhǔguān  (đã học HSK5)
1546 主教  zhǔjiào  danh  giám mục
1547 主流  zhǔliú  danh  xu thế chủ đạo
1548 助理  zhùlǐ  danh  trợ lý
1549 主宰  zhǔzǎi  động  làm chủ
1550 注册  zhùcè  (đã học HSK5)
1551 祝贺  zhùhè  (đã học HSK4)
1552 注入  zhùrù  động  rót vào
1553 注重  zhùzhòng  động  chú trọng
1554 著作  zhùzuò  danh  tác phẩm
1555 驻扎  zhùzhā  động  đóng quân
1556 抓获  zhuāhuò  động  bắt giữ
1557 专程  zhuānchéng  phó  đi riêng một chuyến
1558 专心致志  zhuānxīn zhìzhì  cụm  tập trung cao độ
1559 转移  zhuǎnyí  động  di dời
1560 转折  zhuǎnzhé  danh  bước ngoặt
1561 赚取  zhuànqǔ  động  kiếm (tiền)
1562 撰写  zhuànxiě  động  soạn thảo
1563 装订  zhuāngdìng  động  đóng sách
1564 装卸  zhuāngxiè  động  bốc dỡ
1565 壮丽  zhuànglì  tính  hùng vĩ
1566 壮观  zhuàngguān  tính  hùng vĩ
1567 追究  zhuījiū  động  truy cứu
1568 准则  zhǔnzé  danh  chuẩn mực
1569 琢磨  zuómo  động  nghiền ngẫm
1570 资深  zīshēn  tính  lão luyện
1571 姿态  zītài  danh  tư thế
1572 滋生  zīshēng  động  phát sinh
1573 咨询  zīxún  (đã học HSK5)
1574 自不量力  zìbú liànglì  cụm  không biết lượng sức
1575 自顾不暇  zìgù bùxiá  cụm  lo cho mình không xong
1576 自力更生  zìlì gēngshēng  cụm  tự lực cánh sinh
1577 自私  zìsī  tính  ích kỷ
1578 自食其力  zìshí qílì  cụm  tự mình kiếm sống
1579 自食其果  zìshí qíguǒ  cụm  tự làm tự chịu
1580 自我  zìwǒ  danh  cái tôi
1581 自愿  zìyuàn  (đã học HSK5)
1582 综上所述  zōngshàng suǒshù  cụm  tóm lại
1583 纵横交错  zònghéng jiāocuò  cụm  đan xen chằng chịt
1584 纵容  zòngróng  động  dung túng
1585 奏效  zòuxiào  động  có hiệu quả
1586 走廊  zǒuláng  danh  hành lang
1587 走私  zǒusī  động  buôn lậu
1588 租赁  zūlìn  động  thuê
1589 阻碍  zǔ'ài  động  cản trở
1590 祖国  zǔguó  danh  tổ quốc
1591 阻挠  zǔnáo  động  ngăn cản
1592 钻孔  zuānkǒng  động  khoan
1593 罪恶  zuì'è  danh  tội ác
1594 罪犯  zuìfàn  danh  tội phạm
1595 醉醺醺  zuìxūnxūn  tính  say khướt
1596 尊严  zūnyán  danh  tôn nghiêm
1597 遵循  zūnxún  động  tuân theo
1598 尊重  zūnzhòng  (đã học HSK4)
1599 遵循  zūnxún  (lặp từ - bỏ)
1600 作弊  zuòbì  động  gian lận
1601 作风  zuòfēng  danh  tác phong
1602 作案  zuò'àn  động  gây án
1603 作废  zuòfèi  động  hủy bỏ
1604 作怪  zuòguài  động  làm bậy
1605 作孽  zuòniè  động  làm việc ác
1606 作祟  zuòsuì  động  gây tai họa
1607 作威作福  zuòwēi zuòfú  cụm  lạm quyền
1608 做主  zuòzhǔ  động  làm chủ
1609 座谈会  zuòtánhuì  danh  tọa đàm
1610 座无虚席  zuòwú xūxí  cụm  không còn chỗ trống
1611 左右  zuǒyòu  phó  khoảng
1612 字母  zìmǔ  (đã học HSK5)
1613 资助  zīzhù  động  tài trợ
1614 咨询  zīxún  (lặp từ - bỏ)
1615 资源  zīyuán  danh  tài nguyên
1616 姿容  zīróng  danh  dung mạo
1617 姿色  zīsè  danh  sắc đẹp
1618 自由自在  zìyóu zìzài  cụm  tự do tự tại
1619 综合  zōnghé  (đã học HSK5)
1620 棕色  zōngsè  danh  màu nâu
1621 总部  zǒngbù  danh  trụ sở chính
1622 纵观  zòngguān  động  quan sát tổng thể
1623 走访  zǒufǎng  động  thăm hỏi
1624 最多  zuìduō  phó  nhiều nhất
1625 钻研  zuānyán  (đã học HSK5)
1626 座  zuò  (đã học HSK5)
1627 做工  zuògōng  (đã học HSK5)
1628 做人  zuòrén  (đã học HSK5)
1629 作业  zuòyè  (đã học HSK5)
1630 总结  zǒngjié  (đã học HSK4)
1631 宗法  zōngfǎ  danh  tôn pháp
1632 纵深  zòngshēn  danh  chiều sâu
1633 综合症  zōnghézhèng  danh  hội chứng
1634 总结性  zǒngjiéxìng  tính  mang tính tổng kết
1635 最底限度  zuìdǐ xiàndù  cụm  giới hạn thấp nhất
1636 尊卑  zūnbēi  danh  tôn ti
1637 准许  zhǔnxǔ  động  cho phép
1638 资料库  zīliàokù  danh  kho dữ liệu
1639 祖先  zǔxiān  danh  tổ tiên
1640 自传  zìzhuàn  danh  tự truyện
1641 资源分配  zīyuán fēnpèi  cụm  phân bổ tài nguyên
1642 自私自利  zīsī zìlì  cụm  ích kỷ tư lợi
1643 座右铭  zuòyòumíng  (đã học HSK5)
1644 准时  zhǔnshí  (đã học HSK4)
1645 阻碍  zǔ'ài  (đã học HSK6)
1646 自动  zìdòng  tính  tự động
1647 子弹  zǐdàn  danh  đạn
1648 自豪  zìháo  tính  tự hào
1649 棕榈  zōnglǘ  danh  cây cọ
1650 最终  zuìzhōng  tính  cuối cùng
        ` // Bạn dán tiếp HSK6 vào đây
    }
};

// ==========================================
// 2. BỘ GIẢI MÃ DỮ LIỆU THÔNG MINH (CHỐNG LỖI NÂNG CẤP)
// ==========================================
const urlParams = new URLSearchParams(window.location.search);
const currentCourseId = urlParams.get('course') || 'hsk1';

// Lớp bảo vệ: Nếu URL sai, tự động về HSK1
const courseInfo = COURSE_DATABASE[currentCourseId] || COURSE_DATABASE['hsk1'];

const allWords = [];
const lines = courseInfo.data.split('\n');

const posMarkers = [
    "động từ khuyết thiếu", "động từ khuyết", "trợ từ cấu trúc", "trợ từ nghi vấn", 
    "danh/động", "đại/số", "tính/giới", "động từ", "danh từ", "tính từ", "trợ từ", 
    "lượng từ", "phó từ", "đại từ", "liên từ", "số từ", "tiền tố", "cụm từ", 
    "thán từ", "giới từ", "danh", "động", "tính", "số", "phó", "liên", "trợ", "cụm"
];

for (let line of lines) {
    line = line.trim();
    if (!line || line.includes("STT") || line.includes("Chữ Hán")) continue;

    // Xóa số thứ tự đầu dòng
    let cleanLine = line.replace(/^\d+[\.\s]*/, '');
    let lowerLine = cleanLine.toLowerCase(); // Ép về chữ thường để quét không bị sót
    
    let foundPos = "";
    let markerStartIdx = -1;
    let markerLen = 0;

    for (let marker of posMarkers) {
        let idx = lowerLine.indexOf(" " + marker + " "); 
        if (idx !== -1) {
            idx = idx + 1; // Bỏ qua khoảng trắng đầu
        } else {
            idx = lowerLine.indexOf(marker); 
        }
        
        if (idx !== -1 && (markerStartIdx === -1 || idx < markerStartIdx)) {
            markerStartIdx = idx;
            foundPos = marker; // Luôn hiển thị loại từ bằng chữ thường cho đẹp
            markerLen = marker.length;
        }
    }

    let hanzi, pinyin, type, meaning;

    if (markerStartIdx !== -1) {
        // Tách phần trước (Hanzi, Pinyin) và sau (Nghĩa)
        let frontPart = cleanLine.substring(0, markerStartIdx).trim();
        let backPart = cleanLine.substring(markerStartIdx + markerLen).trim();

        let parts = frontPart.split(/\s+/);
        hanzi = parts[0];
        pinyin = parts.slice(1).join(' ').trim();

        if (!pinyin) {
            let hanziMatch = frontPart.match(/^[\u4e00-\u9fa5｜\|]+/);
            if (hanziMatch) {
                hanzi = hanziMatch[0];
                pinyin = frontPart.substring(hanzi.length).trim();
            }
        }

        type = foundPos;
        meaning = backPart;
        if (meaning.startsWith(',')) meaning = meaning.substring(1).trim();

    } else {
        // CỨU HỘ: Nếu dòng từ vựng không có "Từ loại", vẫn bóc tách và nạp vào web
        let parts = cleanLine.split(/\s+/);
        if(parts.length >= 3) {
            hanzi = parts[0];
            pinyin = parts[1];
            meaning = parts.slice(2).join(' ').trim();
            type = ""; // Bỏ trống loại từ
        } else {
            continue; // Lỗi cú pháp quá nặng thì bỏ qua
        }
    }

    let drawHanzi = hanzi ? hanzi.replace(/[a-zA-Z0-9\s\|\/·（）｜]/g, '') : "";

    if (hanzi) {
        allWords.push({
            hanzi: drawHanzi || hanzi,
            fullHanzi: hanzi,
            pinyin: pinyin,
            wordType: type,
            meaning: meaning,
            status: "learning"
        });
    }
}

const groupedLists = [];
for (let idx = 0; idx < allWords.length; idx += courseInfo.wordsPerList) {
    groupedLists.push(allWords.slice(idx, idx + courseInfo.wordsPerList));
}

// ==========================================
// 3. KHỞI TẠO GIAO DIỆN
// ==========================================
let currentMode = "flashcard"; 
let currentListIndex = 0;
let currentWordIndex = 0;
let isFlipped = false;
let quizCorrectCount = 0;
let quizWrongCount = 0;

if (document.getElementById("course-title")) {
    document.getElementById("course-title").innerHTML = `${courseInfo.title} <span class="badge">${groupedLists.length} bài học</span>`;
    document.getElementById("total-lists").textContent = groupedLists.length;
}

function normalizePinyin(str) {
    return str.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, "").toLowerCase();
}

function formatMeaning(word) {
    if (word.wordType) return `<span class="meaning-type">(${word.wordType})</span> <span class="meaning-text">${word.meaning}</span>`;
    return `<span class="meaning-text">${word.meaning}</span>`;
}

const tabs = document.querySelectorAll('.tab');
const workspaces = document.querySelectorAll('.workspace');
tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        currentMode = tab.getAttribute('data-tab');
        currentWordIndex = 0; quizCorrectCount = 0; quizWrongCount = 0;
        workspaces.forEach(ws => ws.classList.add('hidden'));
        document.getElementById(`ws-${currentMode}`).classList.remove('hidden');
        loadCurrentMode();
    });
});

function loadCurrentMode() {
    updateCommonProgress();
    if (currentMode === 'flashcard') loadFlashcard();
    else if (currentMode === 'quiz') loadQuiz();
    else if (currentMode === 'listening') loadListening();
    else if (currentMode === 'typing') loadTyping();
    else if (currentMode === 'writing') loadWriting();
}

window.changeList = function(index) {
    currentListIndex = index; currentWordIndex = 0; quizCorrectCount = 0; quizWrongCount = 0;
    renderSidebar(); loadCurrentMode(); 
}

function nextWord() {
    if (groupedLists.length === 0) return;
    const currentList = groupedLists[currentListIndex];
    if (currentWordIndex < currentList.length - 1) {
        currentWordIndex++; loadCurrentMode();
    } else {
        alert("Chúc mừng! Bạn đã hoàn thành bài tập List " + (currentListIndex + 1));
    }
}

function updateCommonProgress() {
    if (groupedLists.length === 0) return;
    const list = groupedLists[currentListIndex];
    const stepCountStr = `${currentWordIndex + 1}/${list.length}`;
    const percent = Math.round(((currentWordIndex + 1) / list.length) * 100);
    document.querySelectorAll('.step-count').forEach(el => el.textContent = currentMode==='flashcard' ? stepCountStr : `Câu hỏi ${stepCountStr}`);
    document.querySelectorAll('.step-percent').forEach(el => el.textContent = `${percent}%`);
    document.querySelectorAll('.step-fill').forEach(el => el.style.width = `${percent}%`);
}

// ===============================================
// 4. CÁC TÍNH NĂNG CHÍNH
// ===============================================

function loadFlashcard() {
    if (groupedLists.length === 0) {
        document.getElementById("word-hanzi").textContent = "⚠ LỖI DATA";
        document.getElementById("word-pinyin").textContent = "Chưa có từ vựng";
        document.getElementById("word-meaning").textContent = "Vui lòng thêm từ vựng vào file JavaScript";
        return;
    }

    const word = groupedLists[currentListIndex][currentWordIndex];
    document.getElementById("word-hanzi").textContent = word.fullHanzi;
    document.getElementById("word-pinyin").textContent = word.pinyin;
    const elMeaning = document.getElementById("word-meaning");
    elMeaning.textContent = "Bấm thẻ để xem nghĩa";
    elMeaning.style.color = "#a0aec0";
    isFlipped = false;
}

document.getElementById("flashcard").addEventListener("click", function() {
    if (groupedLists.length === 0) return;
    const word = groupedLists[currentListIndex][currentWordIndex];
    const elMeaning = document.getElementById("word-meaning");
    if (!isFlipped) {
        elMeaning.innerHTML = formatMeaning(word);
        elMeaning.style.color = "inherit";
        isFlipped = true;
    } else {
        elMeaning.textContent = "Bấm thẻ để xem nghĩa";
        elMeaning.style.color = "#a0aec0";
        isFlipped = false;
    }
});

document.getElementById("btn-listen").addEventListener("click", () => {
    if(groupedLists.length > 0) playAudio(groupedLists[currentListIndex][currentWordIndex].fullHanzi);
});
document.getElementById("btn-review").addEventListener("click", () => { updateStatus("learning"); nextWord(); });
document.getElementById("btn-mastered").addEventListener("click", () => { updateStatus("mastered"); nextWord(); });
document.getElementById("btn-prev").addEventListener("click", () => { if(currentWordIndex > 0) { currentWordIndex--; loadCurrentMode(); } });
document.getElementById("btn-next").addEventListener("click", nextWord);

function loadQuiz() {
    if (groupedLists.length === 0) return;
    document.getElementById("quiz-question-area").classList.remove("hidden");
    document.getElementById("quiz-result-area").classList.add("hidden");
    const currentWord = groupedLists[currentListIndex][currentWordIndex];
    document.getElementById("quiz-question").textContent = currentWord.fullHanzi;
    
    let distractors = [];
    while (distractors.length < 3 && allWords.length >= 4) {
        let randWord = allWords[Math.floor(Math.random() * allWords.length)];
        if (randWord.fullHanzi !== currentWord.fullHanzi && !distractors.includes(randWord)) distractors.push(randWord);
    }
    
    let options = [currentWord, ...distractors];
    options.sort(() => Math.random() - 0.5); 
    const letters = ['A', 'B', 'C', 'D'];
    const quizOptionsBox = document.getElementById("quiz-options"); 
    quizOptionsBox.innerHTML = "";
    
    options.forEach((opt, idx) => {
        let btn = document.createElement("button"); btn.className = "opt-btn";
        btn.innerHTML = `<span class="opt-letter">${letters[idx]}</span> ${opt.meaning}`;
        btn.onclick = () => {
            Array.from(quizOptionsBox.children).forEach(b => b.onclick = null); 
            if (opt.meaning === currentWord.meaning) { btn.classList.add("correct"); quizCorrectCount++; } 
            else {
                btn.classList.add("wrong"); quizWrongCount++;
                Array.from(quizOptionsBox.children).forEach(b => { if(b.textContent.includes(currentWord.meaning)) b.classList.add("correct"); });
            }
            setTimeout(nextQuizQuestion, 1200); 
        };
        quizOptionsBox.appendChild(btn);
    });
}

function nextQuizQuestion() {
    if (currentWordIndex < groupedLists[currentListIndex].length - 1) { currentWordIndex++; loadCurrentMode(); } 
    else {
        document.getElementById("quiz-question-area").classList.add("hidden");
        document.getElementById("quiz-result-area").classList.remove("hidden");
        document.getElementById("quiz-stat-correct").textContent = quizCorrectCount;
        document.getElementById("quiz-stat-wrong").textContent = quizWrongCount;
    }
}
document.getElementById("btn-quiz-retry").addEventListener("click", () => { currentWordIndex = 0; quizCorrectCount = 0; quizWrongCount = 0; loadCurrentMode(); });

let isListeningErrorState = false;
const listenInput = document.getElementById("listen-input");
function loadListening() {
    if (groupedLists.length === 0) return;
    isListeningErrorState = false;
    document.getElementById("listen-input-wrapper").classList.remove("hidden");
    document.getElementById("listen-feedback-area").classList.add("hidden");
    document.getElementById("listen-check-btn").textContent = "Kiểm tra";
    listenInput.value = "";
    playAudio(groupedLists[currentListIndex][currentWordIndex].fullHanzi);
}
document.getElementById("listen-play-btn").addEventListener("click", () => { if(groupedLists.length > 0) playAudio(groupedLists[currentListIndex][currentWordIndex].fullHanzi) });
document.getElementById("listen-check-btn").addEventListener("click", () => {
    if (groupedLists.length === 0) return;
    if (isListeningErrorState) { nextWord(); return; } 
    const currentWord = groupedLists[currentListIndex][currentWordIndex];
    let val = listenInput.value.trim().toLowerCase();
    let normPinyin = normalizePinyin(currentWord.pinyin);
    if (val === currentWord.fullHanzi || val === normPinyin || val === currentWord.pinyin.toLowerCase() || val === currentWord.hanzi) {
        listenInput.classList.add("success"); setTimeout(nextWord, 1000);
    } else {
        document.getElementById("listen-input-wrapper").classList.add("hidden");
        document.getElementById("listen-feedback-area").classList.remove("hidden");
        document.getElementById("listen-wrong-text").textContent = listenInput.value || "(để trống)";
        document.getElementById("listen-correct-hanzi").textContent = currentWord.fullHanzi;
        document.getElementById("listen-correct-pinyin").textContent = currentWord.pinyin;
        document.getElementById("listen-correct-meaning").innerHTML = formatMeaning(currentWord);
        document.getElementById("listen-check-btn").textContent = "Câu tiếp theo →";
        isListeningErrorState = true;
    }
});

let isTypingErrorState = false;
const typeInput = document.getElementById("typing-input");
function loadTyping() {
    if (groupedLists.length === 0) return;
    isTypingErrorState = false;
    document.getElementById("typing-input-wrapper").classList.remove("hidden");
    document.getElementById("typing-feedback-area").classList.add("hidden");
    document.getElementById("typing-check-btn").textContent = "Kiểm tra";
    typeInput.value = "";
    document.getElementById("typing-question").innerHTML = formatMeaning(groupedLists[currentListIndex][currentWordIndex]);
}
document.getElementById("typing-check-btn").addEventListener("click", () => {
    if (groupedLists.length === 0) return;
    if (isTypingErrorState) { nextWord(); return; }
    const currentWord = groupedLists[currentListIndex][currentWordIndex];
    let val = typeInput.value.trim().toLowerCase();
    let normPinyin = normalizePinyin(currentWord.pinyin);
    if (val === currentWord.fullHanzi || val === normPinyin || val === currentWord.pinyin.toLowerCase() || val === currentWord.hanzi) {
        typeInput.classList.add("success"); setTimeout(nextWord, 1000);
    } else {
        document.getElementById("typing-input-wrapper").classList.add("hidden");
        document.getElementById("typing-feedback-area").classList.remove("hidden");
        document.getElementById("typing-wrong-text").textContent = typeInput.value || "(để trống)";
        document.getElementById("typing-correct-hanzi").textContent = currentWord.fullHanzi;
        document.getElementById("typing-correct-pinyin").textContent = currentWord.pinyin;
        document.getElementById("typing-check-btn").textContent = "Câu tiếp theo →";
        isTypingErrorState = true;
    }
});

let hanziWriter = null; let writingCharIndex = 0; let writingWordChars = "";
function loadWriting() {
    if (groupedLists.length === 0) return;
    const currentWord = groupedLists[currentListIndex][currentWordIndex];
    writingWordChars = currentWord.hanzi; writingCharIndex = 0;
    document.getElementById("writing-word-display").textContent = currentWord.fullHanzi;
    document.getElementById("writing-pinyin").textContent = currentWord.pinyin;
    document.getElementById("writing-meaning").innerHTML = formatMeaning(currentWord);
    document.getElementById("btn-writing-next").disabled = true;
    document.getElementById("btn-writing-next").classList.add("btn-disabled");
    renderWritingChar();
}
function renderWritingChar() {
    const char = writingWordChars[writingCharIndex];
    if (!char) {
        document.getElementById("btn-writing-next").disabled = false;
        document.getElementById("btn-writing-next").classList.remove("btn-disabled"); return;
    }
    document.getElementById("stroke-errors").textContent = "0"; document.getElementById("character-canvas").innerHTML = "";
    hanziWriter = HanziWriter.create('character-canvas', char, {
        width: 250, height: 250, padding: 10, showCharacter: false, showOutline: true, strokeAnimationSpeed: 1.5, delayBetweenStrokes: 150, strokeColor: '#e60000', radicalColor: '#e60000', outlineColor: '#e2e8f0'
    });
    startWritingQuiz();
}
let currentAttempt = 1; 

function startWritingQuiz() {
    let errorCount = 0; 
    document.getElementById("stroke-errors").textContent = errorCount;
    
    // Cập nhật dòng text hiển thị lần viết hiện tại
    const charIndexText = `Viết chữ ${writingCharIndex + 1}/${writingWordChars.length}`;
    document.getElementById("writing-char-index").textContent = `${charIndexText} (Lần ${currentAttempt}/2)`;

    hanziWriter.quiz({
        onMistake: function(strokeData) {
            errorCount++;
            document.getElementById("stroke-errors").textContent = errorCount;

            // KIỂM TRA ĐIỀU KIỆN PHẠT: Sai 3 nét
            if (errorCount >= 3) {
                // 1. Reset lỗi về 0
                errorCount = 0; 
                document.getElementById("stroke-errors").textContent = errorCount;
                
                // 2. Gọi hộp thoại thông báo hiện lên
                const toast = document.getElementById("custom-toast");
                toast.classList.add("toast-show");
                
                // 3. Tự động tắt thông báo sau 2 giây (2000 ms)
                setTimeout(() => {
                    toast.classList.remove("toast-show");
                }, 2000);
                
                // Gọi lại quiz() ngay lập tức để reset bảng vẽ mà không tăng số lần
                hanziWriter.quiz(); 
            }
        },
        
        onComplete: function() {
            // NẾU VỪA VIẾT XONG LẦN 1
            if (currentAttempt === 1) {
                currentAttempt = 2; // Tăng lên lần 2
                errorCount = 0;     // Reset lỗi
                
                // Cập nhật giao diện
                document.getElementById("stroke-errors").textContent = errorCount;
                document.getElementById("writing-char-index").textContent = `${charIndexText} (Lần 2/2)`;

                // Đợi 1 giây rồi xóa bảng bắt viết lại lần 2
                setTimeout(function() {
                    hanziWriter.quiz(); 
                }, 1000);
                
            } 
            // NẾU ĐÃ VIẾT XONG LẦN 2
            else {
                currentAttempt = 1; // Trả lại lần 1 chuẩn bị cho chữ cái tiếp theo (nếu có)
                writingCharIndex++; // Chuyển sang chữ Hán tiếp theo trong từ ghép
                
                // Kiểm tra xem đã hết chữ trong từ chưa
                if (writingCharIndex < writingWordChars.length) {
                    setTimeout(renderWritingChar, 1000); // Đợi 1 giây rồi load chữ tiếp theo
                } else {
                    // Nếu đã viết xong toàn bộ từ -> Mở khóa nút "Từ tiếp theo"
                    document.getElementById("btn-writing-next").disabled = false; 
                    document.getElementById("btn-writing-next").classList.remove("btn-disabled");
                }
            }
        }
    });
}
document.getElementById("btn-animate-stroke").addEventListener("click", () => {
    if(hanziWriter) hanziWriter.animateCharacter({ onComplete: function() { setTimeout(startWritingQuiz, 500); } });
});
document.getElementById("btn-writing-next").addEventListener("click", nextWord);

function updateStatus(status) { 
    if (groupedLists.length > 0) {
        groupedLists[currentListIndex][currentWordIndex].status = status; 
        renderSidebar(); 
    }
}

function renderSidebar() {
    const elSidebarList = document.getElementById("sidebar-list"); 
    if(!elSidebarList) return;
    elSidebarList.innerHTML = ""; 
    let totalMasteredApp = 0;
    
    groupedLists.forEach((list, index) => {
        const isActive = index === currentListIndex ? "active" : "";
        const masteredCount = list.filter(w => w.status === "mastered").length; totalMasteredApp += masteredCount; 
        const progressPercent = Math.round((masteredCount / list.length) * 100) || 0;
        elSidebarList.insertAdjacentHTML('beforeend', `<div class="list-item ${isActive}" onclick="changeList(${index})"><div class="item-number">${index + 1}</div><div class="item-info"><h4>List ${index + 1}</h4><p>${list.length} từ • ${masteredCount} đã thuộc</p><div class="item-progress"><div class="fill" style="width: ${progressPercent}%;"></div></div></div></div>`);
    });
    
    if (allWords.length > 0) {
        const totalPercent = Math.round((totalMasteredApp / allWords.length) * 100) || 0;
        document.querySelector(".vocab-count").textContent = `${totalMasteredApp}/${allWords.length} từ đã thuộc`;
        localStorage.setItem(`progress_${currentCourseId}`, totalMasteredApp);
        document.querySelector(".progress-text span:last-child").textContent = `${totalPercent}%`;
        document.querySelector(".course-header .progress-fill").style.width = `${totalPercent}%`;
    }
}

function playAudio(text) { 
    const utterance = new SpeechSynthesisUtterance(text); 
    utterance.lang = "zh-CN"; 
    window.speechSynthesis.speak(utterance); 
}

const modalOverlay = document.getElementById("reset-modal");
document.getElementById("btn-reset").addEventListener("click", () => { if(modalOverlay) modalOverlay.classList.remove("hidden") });
document.getElementById("modal-btn-cancel").addEventListener("click", () => { if(modalOverlay) modalOverlay.classList.add("hidden") });
document.getElementById("modal-btn-confirm").addEventListener("click", () => {
    if (groupedLists.length > 0) {
        groupedLists[currentListIndex].forEach(w => w.status = "learning"); 
        currentWordIndex = 0; renderSidebar(); loadCurrentMode(); 
    }
    if(modalOverlay) modalOverlay.classList.add("hidden"); 
});

// Khởi chạy
renderSidebar(); 
loadCurrentMode();
$(function(){
	//顶部隐藏部分
	var flag = true;
	$('.NEhBtn').click(function(){
		if(flag){
			$(this).css({'background':'#000','transition':'all 0.5s'});
			$('.NEhBtn i').css({'width':'34px','height':'34px','margin':'43px 43px','backgroundPosition':'-34px 0px'});
			$('#NEhide').stop(true,true).slideDown(300).css({'display':'block'});
			flag = false;
		}else{
			$(this).css({'background':'#C80E2F','transition':'all 0.5s'});
			$('.NEhBtn i').css({'width':'35px','height':'23px','margin':'50px 43px','backgroundPosition':'0 -5px'});
			$('#NEhide').stop(true,true).slideUp(400);
			flag = true;
		}
	});
	//轮播
	var k = 0;
	var timer = null;
	//封装轮播
	function ShowBanner(){
		$('.NEbPic li').eq(k).stop(true,true).animate({opacity: 1},1000).css({"z-index": 1}).siblings().stop(true,true).animate({opacity: 0},1000).css({"z-index": 0});
		$(".neDot dd").eq(k).addClass("Dotselect").siblings().removeClass("Dotselect");
		//左右隐藏条
		if(k==1){
			//prev
			$('#PrevCont o').css({'backgroundImage':'url(img/1-1.jpg)'});
			$('#PrevCont h2').text('《天下》手游');
			$('#PrevCont p').text('今日App Store正式上线');
			//next
			$('#NextCont o').css({'backgroundImage':'url(img/4-4.jpg)'});
			$('#NextCont h2').text('《倩女幽魂》');
			$('#NextCont p').text('倩女幽魂手游正式上线');
		}else if(k==2){
			//prev
			$('#PrevCont o').css({'backgroundImage':'url(img/3-3.jpg)'});
			$('#PrevCont h2').text('《永恒文明》');
			$('#PrevCont p').text('神秘古文明 征战在即！');
			//next
			$('#NextCont o').css({'backgroundImage':'url(img/2-2.jpg)'});
			$('#NextCont h2').text('魔法禁书目录');
			$('#NextCont p').text('正版手游 事前登录开启');
		}else if(k==3){
			//prev
			$('#PrevCont o').css({'backgroundImage':'url(img/4-4.jpg)'});
			$('#PrevCont h2').text('《倩女幽魂》');
			$('#PrevCont p').text('倩女幽魂手游正式上线');
			//next
			$('#NextCont o').css({'backgroundImage':'url(img/5-5.jpg)'});
			$('#NextCont h2').text('520游戏热爱日');
			$('#NextCont p').text('游戏热爱者的节日，释放热爱！');
		}else if(k==4){
			//prev
			$('#PrevCont o').css({'backgroundImage':'url(img/2-2.jpg)'});
			$('#PrevCont h2').text('魔法禁书目录');
			$('#NextCont p').text('正版手游 事前登录开启');
			//next
			$('#NextCont o').css({'backgroundImage':'url(img/1-1.jpg)'});
			$('#NextCont h2').text('《天下》手游');
			$('#NextCont p').text('今日App Store正式上线');
		}else if(k==0){
			//prev
			$('#PrevCont o').css({'backgroundImage':'url(img/5-5.jpg)'});
			$('#PrevCont h2').text('520游戏热爱日');
			$('#PrevCont p').text('游戏热爱者的节日，释放热爱！');
			//next
			$('#NextCont o').css({'backgroundImage':'url(img/3-3.jpg)'});
			$('#NextCont h2').text('《永恒文明》');
			$('#NextCont p').text('神秘古文明 征战在即！');
		}
		clearInterval(timer);
		timer = setTimeout(ShowBanner,5000);
		k++;
		if(k==5){k=0}
	}
	//自动播放
	ShowBanner();
	//圆点切换
	$('.neDot dd').click(function(){
		var i = $(this).index();
		k = i;
		$(".neDot dd").eq(k).addClass("Dotselect").siblings().removeClass("Dotselect");
		clearInterval(timer);
		timer = setTimeout(ShowBanner,0);
		console.log(k);
	});
	//切换轮播
	/*var o = 0;
	function ShowBanner2(){
		k==o;
		o--;
		$('.NEbPic li').eq(o).stop(true,true).animate({opacity: 1},1000).css({"z-index": 1}).siblings().stop(true,true).animate({opacity: 0},1000).css({"z-index": 0});
		$(".neDot dd").eq(o).addClass("Dotselect").siblings().removeClass("Dotselect");
		if(o==-1){o=4}
		console.log(o);
	}*/
	//左切换
	$('.NEbPrev').click(function(){
		clearInterval(timer);
		timer = setTimeout(ShowBanner,0);
	});
	//右切换
	$('.NEbNext').click(function(){
		clearInterval(timer);
		timer = setTimeout(ShowBanner,0);
	});
	//游戏动态
	$('#dtBtn2').click(function(){
		$(this).css({'backgroundPosition':'-47px -20px'}).siblings('i').css({'backgroundPosition':'-37px -20px'});
		$('.NEnPic ul').stop(true,true).animate({marginLeft:'-640px'},500);
	})
	$('#dtBtn1').click(function(){
		$(this).css({'backgroundPosition':'-47px -20px'}).siblings('i').css({'backgroundPosition':'-37px -20px'});
		$('.NEnPic ul').stop(true,true).animate({marginLeft:'0'},500);
	})
	//热点手游  换一批
	function ListQH1(li1All,li1,li2,li3,li2All,li21,li22,li23){
		li1All.css({'transform':'scale(0,0)','opacity':0,'transition':'all 0.8s'});
		li1.css({'transitionDelay':'0.2s'});
		li2.css({'transitionDelay':'0.4s'});
		li3.css({'transitionDelay':'0.6s'});
		li2All.css({'transform':'scale(1,1)','opacity':1,'transition':'all 0.8s'});
		li21.css({'transitionDelay':'0.8s'});
		li22.css({'transitionDelay':'1.0s'});
		li23.css({'transitionDelay':'1.2s'});
	}
	function ListQH2(li2All,li21,li22,li23,li3All,li31,li32,li33){
		li2All.css({'transform':'scale(0,0)','opacity':0,'transition':'all 0.8s'});
		li21.css({'transitionDelay':'0.2s'});
		li22.css({'transitionDelay':'0.4s'});
		li23.css({'transitionDelay':'0.6s'});
		li3All.css({'transform':'scale(1,1)','opacity':1,'transition':'all 0.8s'});
		li31.css({'transitionDelay':'0.8s'});
		li32.css({'transitionDelay':'1.0s'});
		li33.css({'transitionDelay':'1.2s'});
	}
	function ListQH3(li3All,li31,li32,li33,li1All,li1,li2,li3){
		li3All.css({'transform':'scale(0,0)','opacity':0,'transition':'all 0.8s'});
		li31.css({'transitionDelay':'0.2s'});
		li32.css({'transitionDelay':'0.4s'});
		li33.css({'transitionDelay':'0.6s'});
		li1All.css({'transform':'scale(1,1)','opacity':1,'transition':'all 0.8s'});
		li1.css({'transitionDelay':'0.8s'});
		li2.css({'transitionDelay':'1.0s'});
		li3.css({'transitionDelay':'1.2s'});
	}
	var flagLi = 1;
	$('#changePicA').click(function(){
		if(flagLi==1){
			ListQH1($('#neHotCon1Li li'),$('.neHotCon_1'),$('.neHotCon_2'),$('.neHotCon_3'),$('#neHotCon1Li2 li'),$('.neHotCon_21'),$('.neHotCon_22'),$('.neHotCon_23'));
			flagLi = 2;
		}else if(flagLi==2){
			ListQH2($('#neHotCon1Li2 li'),$('.neHotCon_21'),$('.neHotCon_22'),$('.neHotCon_23'),$('#neHotCon1Li3 li'),$('.neHotCon_31'),$('.neHotCon_32'),$('.neHotCon_33'));
			flagLi = 3;
		}else if(flagLi==3){
			ListQH3($('#neHotCon1Li3 li'),$('.neHotCon_31'),$('.neHotCon_32'),$('.neHotCon_33'),$('#neHotCon1Li li'),$('.neHotCon_1'),$('.neHotCon_2'),$('.neHotCon_3'));
			flagLi=1;
		}
	})
	//玩家热议  切换
	$('#discussTab').click(function(){
		$(this).css({'color':'#C80E2F'});
		$('#discussVideo').css({'color':'#272a2c'});
		$('.neGET1Co').css({'color':'#272a2c !important'});
		$('#changePicC').css({'display':'block'});
		$('#changePicB').css({'display':'none'});
		$('.neGE_video').stop(true,true).animate({right:'1366px'},500);
		$('.neGE_hotSay').stop(true,true).animate({left:0},500);
	})
	$('#discussVideo').click(function(){
		$(this).css({'color':'#C80E2F'});
		$('#discussTab').css({'color':'#272a2c'});
		$('#changePicC').css({'display':'none'});
		$('#changePicB').css({'display':'block'});
		$('.neGE_video').stop(true,true).animate({right:0},500);
		$('.neGE_hotSay').stop(true,true).animate({left:'1366px'},500);
	})
	//游戏视频  换一批
	var flagLi2 = 1;
	$('#changePicB').click(function(){
		if(flagLi2==1){
			ListQH1($('#videoList1 li'),$('.videoList_1'),$('.videoList_2'),$('.videoList_3'),$('#videoList2 li'),$('.videoList_21'),$('.videoList_22'),$('.videoList_23'));
			flagLi2 = 2;
		}else if(flagLi2==2){
			ListQH2($('#videoList2 li'),$('.videoList_21'),$('.videoList_22'),$('.videoList_23'),$('#videoList3 li'),$('.videoList_31'),$('.videoList_32'),$('.videoList_33'));
			flagLi2 = 3;
		}else if(flagLi2==3){
			ListQH3($('#videoList3 li'),$('.videoList_31'),$('.videoList_32'),$('.videoList_33'),$('#videoList1 li'),$('.videoList_1'),$('.videoList_2'),$('.videoList_3'));
			flagLi2=1;
		}
	})
	//玩家热议  换一批
	var flagLi3 = 1;
	$('#changePicC').click(function(){
		if(flagLi3==1){
			ListQH1($('#hotList1 li'),$('.hotList_1'),$('.hotList_2'),$('.hotList_3'),$('#hotList2 li'),$('.hotList_21'),$('.hotList_22'),$('.hotList_23'));
			flagLi3 = 2;
		}else if(flagLi3==2){
			ListQH2($('#hotList2 li'),$('.hotList_21'),$('.hotList_22'),$('.hotList_23'),$('#hotList3 li'),$('.hotList_31'),$('.hotList_32'),$('.hotList_33'));
			flagLi3 = 3;
		}else if(flagLi3==3){
			ListQH3($('#hotList3 li'),$('.hotList_31'),$('.hotList_32'),$('.hotList_33'),$('#hotList1 li'),$('.hotList_1'),$('.hotList_2'),$('.hotList_3'));
			flagLi3=1;
		}
	})

	//======================================
	//新增功能
	//======================================

	//游戏数据库
	var gamesDatabase = [
		{name:"梦幻西游电脑版",type:"角色扮演",img:"img/hot1.jpg",desc:"国民级回合制游戏"},
		{name:"新大话西游2",type:"角色扮演",img:"img/hot2.jpg",desc:"经典西游题材游戏"},
		{name:"天下3",type:"角色扮演",img:"img/hot4.jpg",desc:"网易顶级品质旗舰"},
		{name:"倩女幽魂",type:"角色扮演",img:"img/hot2.jpg",desc:"新一代国民手游"},
		{name:"阴阳师",type:"回合制",img:"img/hot9.jpg",desc:"网易旗舰级游戏"},
		{name:"率土之滨",type:"策略",img:"img/hot5.jpg",desc:"多人地缘战略游戏"},
		{name:"乱斗西游2",type:"MOBA+RPG",img:"img/hot4.jpg",desc:"MOBA+RPG游戏"},
		{name:"无限幻斗",type:"动作游戏",img:"img/hot6.jpg",desc:"动作游戏"},
		{name:"小李飞刀",type:"ARPG",img:"img/hot7.jpg",desc:"3D动作卡牌"},
		{name:"狩猎纪元",type:"ARPG",img:"img/hot8.jpg",desc:"实时组队巨兽狩猎"},
		{name:"梦幻西游手游",type:"MMORPG",img:"img/hot9.jpg",desc:"国民级手游"},
		{name:"大话西游手游",type:"角色扮演",img:"img/hot2.jpg",desc:"经典手游"},
		{name:"大唐游仙记",type:"3D回合制",img:"img/neGE3.jpg",desc:"网易首款3D回合制"},
		{name:"天下HD",type:"动作游戏",img:"img/neGE1.jpg",desc:"天下系列手游"}
	];

	//搜索功能
	$(document).on('click', '#searchBtn', function(){
		var keyword = $('#searchInput').val().trim();
		if(keyword){
			var results = gamesDatabase.filter(function(game){
				return game.name.toLowerCase().indexOf(keyword.toLowerCase()) !== -1;
			});
			showSearchResults(results, keyword);
		}
	});

	$(document).on('keypress', '#searchInput', function(e){
		if(e.which == 13){
			$('#searchBtn').click();
		}
	});

	function showSearchResults(results, keyword){
		var html = '';
		if(results.length > 0){
			results.forEach(function(game){
				html += '<div class="search-result-item" data-name="'+game.name+'" data-img="'+game.img+'" data-desc="'+game.desc+'">';
				html += '<h3>'+game.name+'</h3>';
				html += '<p>类型: '+game.type+' | '+game.desc+'</p>';
				html += '</div>';
			});
		}else{
			html = '<div class="search-no-result">很抱歉，未找到"'+keyword+'"相关游戏，该游戏您还未拥有</div>';
		}
		$('#searchResults').html(html);
		$('#searchModal').addClass('active');
	}

	$(document).on('click', '.search-close', function(){
		$('#searchModal').removeClass('active');
	});

	$(document).on('click', '#searchModal', function(e){
		if(e.target === this){
			$(this).removeClass('active');
		}
	});

	//回到顶部按钮
	$(window).scroll(function(){
		if($(this).scrollTop() > 300){
			$('#backToTop').addClass('active');
		}else{
			$('#backToTop').removeClass('active');
		}
	});

	$('#backToTop').click(function(){
		$('html,body').animate({scrollTop:0}, 500);
	});

	//用户数据管理
	function getUsers(){
		return JSON.parse(localStorage.getItem('neteaseUsers') || '[]');
	}

	function saveUsers(users){
		localStorage.setItem('neteaseUsers', JSON.stringify(users));
	}

	function getCurrentUser(){
		return JSON.parse(localStorage.getItem('currentUser') || 'null');
	}

	function setCurrentUser(user){
		localStorage.setItem('currentUser', JSON.stringify(user));
	}

	//初始化用户状态
	function initUserStatus(){
		var user = getCurrentUser();
		if(user){
			$('#NEhUser').removeClass('active');
			$('#NEhUserInfo').addClass('active').find('#userName').text(user.username);
		}else{
			$('#NEhUser').addClass('active');
			$('#NEhUserInfo').removeClass('active');
		}
	}
	initUserStatus();

	//登录
	$(document).on('click', '#loginBtn', function(){
		$('#loginModal').addClass('active');
	});

	$(document).on('submit', '#loginForm', function(e){
		e.preventDefault();
		var username = $('#loginUsername').val().trim();
		var password = $('#loginPassword').val().trim();
		var users = getUsers();
		var user = users.find(function(u){return u.username === username && u.password === password;});
		if(user){
			setCurrentUser(user);
			$('#loginModal').removeClass('active');
			initUserStatus();
			$('#loginUsername').val('');
			$('#loginPassword').val('');
		}else{
			alert('用户名或密码错误！');
		}
	});

	$(document).on('click', '.login-close', function(){
		$('#loginModal').removeClass('active');
	});

	$(document).on('click', '#loginModal', function(e){
		if(e.target === this){
			$(this).removeClass('active');
		}
	});

	//注册
	$(document).on('click', '#registerBtn', function(){
		$('#registerModal').addClass('active');
	});

	$(document).on('submit', '#registerForm', function(e){
		e.preventDefault();
		var username = $('#regUsername').val().trim();
		var password = $('#regPassword').val().trim();
		var passwordConfirm = $('#regPasswordConfirm').val().trim();
		if(password !== passwordConfirm){
			alert('两次密码输入不一致！');
			return;
		}
		var users = getUsers();
		if(users.find(function(u){return u.username === username;})){
			alert('用户名已存在！');
			return;
		}
		users.push({username: username, password: password});
		saveUsers(users);
		setCurrentUser({username: username});
		$('#registerModal').removeClass('active');
		initUserStatus();
		$('#regUsername').val('');
		$('#regPassword').val('');
		$('#regPasswordConfirm').val('');
		alert('注册成功！');
	});

	$(document).on('click', '.register-close', function(){
		$('#registerModal').removeClass('active');
	});

	$(document).on('click', '#registerModal', function(e){
		if(e.target === this){
			$(this).removeClass('active');
		}
	});

	//退出
	$(document).on('click', '#logoutBtn', function(){
		localStorage.removeItem('currentUser');
		initUserStatus();
	});

	$(document).on('click', '#myFavoritesBtn', function(){
		updateFavoritesList();
		$('#favoritesModal').addClass('active');
	});

	//收藏夹功能
	var favorites = JSON.parse(localStorage.getItem('favorites') || '[]');

	function getFavorites(){
		return JSON.parse(localStorage.getItem('favorites') || '[]');
	}

	function saveFavorites(favs){
		localStorage.setItem('favorites', JSON.stringify(favs));
	}

	function updateFavoriteButtons(){
		var favs = getFavorites();
		$('.neHotIon').each(function(){
			var gameName = $(this).closest('.neHotA').find('h2').text().replace('《','').replace('》','');
			var isFavorited = favs.some(function(f){return f.name === gameName;});
			if(isFavorited){
				$(this).addClass('favorited');
			}else{
				$(this).removeClass('favorited');
			}
		});
	}

	function updateFavoritesList(){
		var favs = getFavorites();
		var html = '';
		if(favs.length === 0){
			html = '<div class="favorites-empty">暂无收藏的游戏</div>';
		}else{
			favs.forEach(function(game,index){
				html += '<div class="favorite-item">';
				html += '<img src="'+game.img+'" alt="'+game.name+'">';
				html += '<div>';
				html += '<h3>'+game.name+'</h3>';
				html += '<p>'+game.desc+'</p>';
				html += '</div>';
				html += '<span class="remove-favorite" data-index="'+index+'">删除</span>';
				html += '</div>';
			});
		}
		$('#favoritesList').html(html);
	}

	$(document).on('click', '.favorites-btn', function(e){
		// 防止页面跳转和事件冒泡
		e.preventDefault();
		e.stopPropagation();
		updateFavoritesList();
		$('#favoritesModal').addClass('active');
	});

	$('#favoritesList').on('click','.remove-favorite',function(){
		var index = $(this).data('index');
		var favs = getFavorites();
		favs.splice(index,1);
		saveFavorites(favs);
		updateFavoriteButtons();
		updateFavoritesList();
	});

	$(document).on('click', '.favorites-close', function(){
		$('#favoritesModal').removeClass('active');
	});

	$(document).on('click', '#favoritesModal', function(e){
		if(e.target === this){
			$(this).removeClass('active');
		}
	});

	//点赞和收藏功能
	$(document).on('click', '.neHotIon', function(e){
		// 防止页面跳转和事件冒泡
		e.preventDefault();
		e.stopPropagation();
		
		var user = getCurrentUser();
		if(!user){
			alert('请先登录后再进行操作！');
			$('#loginModal').addClass('active');
			return;
		}
		var $this = $(this);
		var $h2 = $this.closest('.neHotA').find('h2');
		var gameName = $h2.text().replace('《','').replace('》','');
		var $img = $this.closest('.neHotA').find('img');
		var gameImg = $img.attr('src');
		var gameDesc = $h2.next('p').text().substring(0,30);

		if($this.hasClass('favorited')){
			var favs = getFavorites();
			favs = favs.filter(function(f){return f.name !== gameName;});
			saveFavorites(favs);
			$this.removeClass('favorited');
		}else{
			var favs = getFavorites();
			favs.push({name:gameName, img:gameImg, desc:gameDesc});
			saveFavorites(favs);
			$this.addClass('favorited');
		}
		updateFavoriteButtons();
	});

	//游戏视频点赞
	$(document).on('click', '.negeIMG .neHotIon', function(e){
		// 防止页面跳转和事件冒泡
		e.preventDefault();
		e.stopPropagation();
		
		var user = getCurrentUser();
		if(!user){
			alert('请先登录后再进行操作！');
			$('#loginModal').addClass('active');
			return;
		}
	});

	//客服中心功能
	$('#neServe .con-wrap6-other a').eq(0).click(function(e){
		e.preventDefault();
		var user = getCurrentUser();
		if(!user){
			alert('请先登录后再联系客服！');
			$('#loginModal').addClass('active');
			return;
		}
		$('#serviceModal').addClass('active');
	});

	$('#serviceForm').submit(function(e){
		e.preventDefault();
		var message = $('#serviceInput').val().trim();
		if(!message) return;

		var html = '<div class="service-message service-user"><p>'+message+'</p></div>';
		$('#serviceMessages').append(html);

		var autoReply = '';
		if(message.indexOf('充值') !== -1 || message.indexOf('退款') !== -1){
			autoReply = '关于充值退款问题，请您登录网易游戏官方客服网站或拨打客服热线：020-83918160进行咨询。';
		}else if(message.indexOf('密码') !== -1 || message.indexOf('账号') !== -1){
			autoReply = '账号安全问题请您通过手机将军令或密保问题进行验证，如需帮助请联系人工客服。';
		}else if(message.indexOf('游戏') !== -1 || message.indexOf('无法进入') !== -1){
			autoReply = '建议您检查网络连接是否稳定，或者尝试重新启动游戏客户端。如问题持续，请提供具体游戏名称和错误信息。';
		}else{
			autoReply = '感谢您的留言，我们已经收到您的问题，稍后会有专业客服人员为您解答。您也可以拨打客服热线：020-83918160。';
		}

		setTimeout(function(){
			var replyHtml = '<div class="service-message service-reply"><p>'+autoReply+'</p></div>';
			$('#serviceMessages').append(replyHtml);
			$('#serviceChat').scrollTop($('#serviceChat')[0].scrollHeight);
		},800);

		$('#serviceInput').val('');
		$('#serviceChat').scrollTop($('#serviceChat')[0].scrollHeight);
	});

	$(document).on('click', '.service-close', function(){
		$('#serviceModal').removeClass('active');
	});

	$(document).on('click', '#serviceModal', function(e){
		if(e.target === this){
			$(this).removeClass('active');
		}
	});

	//页面加载时更新收藏按钮状态
	updateFavoriteButtons();

	//添加收藏按钮到热点手游
	$('.neHotCon').each(function(){
		var favBtn = $('<a href="javascript:;" class="favorites-btn"><i></i><span>收藏</span></a>');
		$(this).find('.neHotIon').after(favBtn);
	});

	//客服入口按钮
	var serviceBtn = $('<a href="javascript:;" class="service-entrance" title="客服中心"></a>');
	$('body').append(serviceBtn);

	serviceBtn.click(function(){
		var user = getCurrentUser();
		if(!user){
			alert('请先登录后再联系客服！');
			$('#loginModal').addClass('active');
			return;
		}
		$('#serviceModal').addClass('active');
	});
})

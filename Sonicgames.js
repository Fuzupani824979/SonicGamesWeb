// Chuỗi ngắn viết dọc, tuyệt đối không bị lỗi tràn hàng
const defaultGames = [
    {
        id: 1,
        title: "Sonic 1",
        desc: "Phiên bản Sonic 1 cổ điển của SEGA.",
        image: "https://i.ytimg.com/vi/FbfZ6iDPQVc/maxresdefault.jpg"
    },
    {
        id: 2,
        title: "Sonic 2",
        desc: "Phiên bản Sonic 2 và Tails của SEGA.",
        image: "https://images.sftcdn.net/images/t_app-cover-s,f_auto/p/f1051f0d-17fa-4a8a-8a02-7dccf899d07f/3122785184/sonic-the-hedgehog-2-how-to-play-sonic-the-hedgehog-2-for-windows.jpg"
    },
    {
        id: 3,
        title: "Sonic 3",
        desc: "Cuộc phiêu lưu của Sonic phần 3.",
        image: "https://assets-prd.ignimgs.com/2022/03/09/sonic3-1646850605833.jpg"
    },
    {
        id: 4,
        title: "Sonic Dash",
        desc: "Tựa game chạy vô tận (endless runner) đình đám của SEGA.",
        image: "https://i.redd.it/m7jruyfkbrgg1.jpeg"
    },
    {
        id: 5,
        title: "Sonic Mania",
        desc: "Tựa game đi cảnh cuộn cảnh 2D tốc độ cao kỷ niệm 25 năm dòng game nhím xanh Sonic.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQg9PybLKXVggcVwTWMtmOlWAfG1D2w3pVjKA&s"
    },
    {
        id: 6,
        title: "Sonic CD",
        desc: "Tựa game đi cảnh tốc độ cao kinh điển của SEGA phát hành lần đầu năm 1993.",
        image: "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/ea37168f-58bf-43ec-b98d-f15c62f681dd/ddo0dnh-2fcdd216-1e4c-4b0d-a6ae-229cabe9f0d8.jpg/v1/fill/w_1192,h_670,q_70,strp/sonic_the_hedgehog_cd_title_screen_by_l_dawg211_ddo0dnh-pre.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7ImhlaWdodCI6Ijw9NzIwIiwicGF0aCI6IlwvZlwvZWEzNzE2OGYtNThiZi00M2VjLWI5OGQtZjE1YzYyZjY4MWRkXC9kZG8wZG5oLTJmY2RkMjE2LTFlNGMtNGIwZC1hNmFlLTIyOWNhYmU5ZjBkOC5qcGciLCJ3aWR0aCI6Ijw9MTI4MCJ9XV0sImF1ZCI6WyJ1cm46c2VydmljZTppbWFnZS5vcGVyYXRpb25zIl19.KRtbCMurSJx-5d0QmJhyxsBNLB4dcbu9YDNecVz8Nwc"
    },
    {
        id: 7,
        title: "Sonic Superstars",
        desc: "Tựa game đi cảnh 2D cuộn cảnh màn hình ngang.",
        image: "https://assets.nintendo.com/image/upload/q_auto/f_auto/store/software/switch/70010000069430/20a06bf1886558538728f46bf4b3bae2875e7d371d3b0d2b3bbf6ea2302f7668"
    },
    {
        id: 8,
        title: "Sonic Racing: CrossWorlds",
        desc: "Tựa game đua xe kart tốc độ cao phát hành bởi SEGA.",
        image: "https://upload.wikimedia.org/wikipedia/en/4/48/Sonic_Racing_-_CrossWorlds_key_art.jpg"
    },
    {
        id: 9,
        title: "Sonic Frontiers",
        desc: "Tựa game phiêu lưu hành động thế giới mở mang tính bước ngoặt của SEGA.",
        image: "https://upload.wikimedia.org/wikipedia/en/thumb/0/0f/SonicFrontiersCoverArt.jpg/250px-SonicFrontiersCoverArt.jpg"
    },
    {
        id: 10,
        title: "Sonic Speed Simulator",
        desc: "Tựa game phiêu lưu hành động tốc độ chính thức từ SEGA trên nền tảng Roblox.",
        image: "https://m.media-amazon.com/images/M/MV5BMDY5YjIzYjctZThlMi00ZGM1LTk3OGMtYWMxNGQxYmU5Y2RiXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        id: 11,
        title: "Sonic X Shadow Generations",
        desc: "Tựa game hành động tốc độ cao gồm 2 trải nghiệm riêng biệt.",
        image: "https://assets.nintendo.com/image/upload/ar_16:9,c_lpad,w_1240/b_white/f_auto/q_auto/store/software/switch/70010000069536/62d840ef779d25a962d0a7710a5b3e46e27df886bcfba7997ee65395da7efaac"
    },
    {
        id: 12,
        title: "Sonic Rumble Party",
        desc: "Tựa game hành động sinh tồn (party royale) quy tụ tối đa 32 người chơi.",
        image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2951690/b5b043746584be58c2064bfa23dd1569529c4153/header.jpg?t=1774872118"
    }
];
if (!localStorage.getItem('sonic_games')) {
    localStorage.setItem('sonic_games', JSON.stringify(defaultGames));
}
function switchPage(pageId) {
    let pages = document.querySelectorAll('.page');
    pages.forEach(function (p) {
        p.classList.remove('active');
    });
    let navs = document.querySelectorAll('nav a');
    navs.forEach(function (n) {
        n.classList.remove('active');
    });
    document.getElementById(pageId).classList.add('active');
    let btn = document.getElementById('nav-' + pageId);
    if (btn) {
        btn.classList.add('active');
    }
}
function loadGames() {
    let str = localStorage.getItem('sonic_games');
    let games = JSON.parse(str);
    let container = document.getElementById('game-container');
    container.innerHTML = '';
    games.forEach(function (g) {
        let card = document.createElement('div');
        card.className = 'game-card';
        // Code hàng dọc nối chuỗi an toàn tuyệt đối
        let html = '';
        html += '<img class="game-img" src="';
        html += g.image;
        html += '">';

        html += '<div class="game-title" style="font-size: 30px; text-align: center;">';
        html += g.title;
        html += '</div>';
        html += '<div class="game-desc" style="font-weight: 900; font-size: 20px; font-family: Times New Roman; text-align: center;">';
        html += g.desc;
        html += '</div>';
        html += '<a class="play-btn" onclick="playGame(';
        html += g.id;
        html += ')" style="font-size: 20px; font-weight: 900; font-family: Times New Roman;">CHƠI</a>';
        card.innerHTML = html;
        container.appendChild(card);
    });
}
function playGame(id) {
    let str = localStorage.getItem('sonic_games');
    let games = JSON.parse(str);
    let game = games.find(function (g) {
        return g.id === id;
    });
    if (game) {
        document.getElementById('detail-title').innerText = game.title;
        document.getElementById('detail-desc').innerText = game.desc;
        document.getElementById('game-window-screen').innerText = "Playing: " + game.title;
        switchPage('play-page');
    }
}
window.addEventListener('storage', function (e) {
    if (e.key === 'sonic_games') {
        loadGames();
    }
});
loadGames();
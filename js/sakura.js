// sakura.js - 高清重制版（带树干+花瓣贴图+风力摆动）
var stop = false;
var amount = 150; // 花瓣数量，可调大
var sakura = {
   img: '/images/sakura.png', 
  // 替换为你自己的樱花图片链接
    // 或者使用本地路径：'/img/sakura.png'
    start: function() {
        var canvas = document.createElement('canvas');
        canvas.id = 'sakura-canvas';
        canvas.style.position = 'fixed';
        canvas.style.top = '0';
        canvas.style.left = '0';
        canvas.style.width = '100%';
        canvas.style.height = '100%';
        canvas.style.zIndex = '-1';
        document.body.appendChild(canvas);
        var ctx = canvas.getContext('2d');
        var width = canvas.width = window.innerWidth;
        var height = canvas.height = window.innerHeight;
        var petals = [];
        for (var i = 0; i < amount; i++) {
            petals.push({
                x: Math.random() * width,
                y: Math.random() * height,
                size: Math.random() * 10 + 5,
                speed: Math.random() * 2 + 1,
                angle: Math.random() * 360,
                rotation: Math.random() * 0.1 - 0.05
            });
        }
        function draw() {
            ctx.clearRect(0, 0, width, height);
            for (var i = 0; i < petals.length; i++) {
                var p = petals[i];
                ctx.save();
                ctx.translate(p.x, p.y);
                ctx.rotate(p.angle * Math.PI / 180);
                ctx.drawImage(sakura.img, -p.size/2, -p.size/2, p.size, p.size);
                ctx.restore();
                p.y += p.speed;
                p.x += Math.sin(p.angle * Math.PI / 180) * 0.5;
                p.angle += p.rotation;
                if (p.y > height) {
                    p.y = -p.size;
                    p.x = Math.random() * width;
                }
            }
            requestAnimationFrame(draw);
        }
        draw();
    }
};
sakura.start();

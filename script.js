/**
 * CORE KERNEL ENGINE - Station Balikpapan
 * Author: Master Modder AL
 */
const kernel = (() => {
    const config = { user: "modderal", pass: "alpro2026", stars: 75 };
    let selected = "";

    // --- 🌌 INSTANT SPREAD NEBULA ---
    const runStars = (cvs) => {
        const ctx = cvs.getContext('2d');
        let pts = [];
        const resize = () => {
            cvs.width = cvs.parentElement.offsetWidth;
            cvs.height = cvs.parentElement.offsetHeight;
        };
        resize();

        class Particle {
            constructor() {
                // LANGSUNG SEBAR: Gak pake nyumpul di tengah cik!
                this.x = Math.random() * cvs.width;
                this.y = Math.random() * cvs.height;
                this.vx = (Math.random() - 0.5) * 0.7;
                this.vy = (Math.random() - 0.5) * 0.7;
            }
            draw() {
                ctx.fillStyle = '#00d2ff';
                ctx.beginPath(); ctx.arc(this.x, this.y, 1.2, 0, Math.PI*2); ctx.fill();
            }
            update() {
                this.x += this.vx; this.y += this.vy;
                if(this.x < 0 || this.x > cvs.width) this.vx *= -1;
                if(this.y < 0 || this.y > cvs.height) this.vy *= -1;
            }
        }

        for(let i=0; i<config.stars; i++) pts.push(new Particle());

        const animate = () => {
            ctx.clearRect(0, 0, cvs.width, cvs.height);
            pts.forEach((p, index) => {
                p.update(); p.draw();
                for(let j=index+1; j<pts.length; j++) {
                    const d = Math.hypot(p.x - pts[j].x, p.y - pts[j].y);
                    if(d < 85) {
                        ctx.strokeStyle = `rgba(0, 210, 255, ${0.8 - d/85})`;
                        ctx.lineWidth = 0.4;
                        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(pts[j].x, pts[j].y); ctx.stroke();
                    }
                }
            });
            requestAnimationFrame(animate);
        };
        animate();
    };

    return {
        init: () => document.querySelectorAll('.star-canvas').forEach(runStars),
        login: () => {
            const u = document.getElementById('username').value;
            const p = document.getElementById('password').value;
            if(u === config.user && p === config.pass) {
                document.getElementById('login-screen').style.display = 'none';
                document.getElementById('main-dashboard').style.display = 'block';
                document.querySelectorAll('.star-canvas').forEach(runStars);
            } else { alert("VOID_ACCESS: WRONG KEY"); }
        },
        select: (btn, name) => {
            selected = name;
            document.querySelectorAll('.pl-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            document.getElementById('terminal').innerHTML += `<br>> ${name} LOADED.`;
        },
        execute: () => {
            const s = document.getElementById('senderNum').value;
            const t = document.getElementById('target').value;
            if(!s || !t || !selected) return alert("ERROR: DATA VOID");
            
            document.getElementById('terminal').innerHTML = `> Establishing tunnel from ${s}...<br>> Launching ${selected} to ${t}...`;
            setTimeout(() => { document.getElementById('success-popup').style.display = 'flex'; }, 3500);
        },
        reset: () => document.getElementById('success-popup').style.display = 'none'
    };
})();

window.onload = kernel.init;

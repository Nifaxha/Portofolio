import { useEffect } from "react";

const useCanvasCursor = () => {
  useEffect(() => {
    // Nonaktifkan pada perangkat layar sentuh (HP/Tablet)
    if (window.matchMedia("(hover: none) and (pointer: coarse)").matches) {
      return;
    }

    const canvas = document.getElementById("canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId;
    let running = true;

    const E = {
      friction: 0.5,
      trails: 20,
      size: 40,
      dampening: 0.25,
      tension: 0.98,
    };

    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    let lines = [];

    function Node() {
      this.x = pos.x;
      this.y = pos.y;
      this.vx = 0;
      this.vy = 0;
    }

    function Line(spring) {
      this.spring = spring + 0.1 * Math.random() - 0.02;
      this.friction = E.friction + 0.01 * Math.random() - 0.002;
      this.nodes = [];
      for (let i = 0; i < E.size; i++) {
        const node = new Node();
        node.x = pos.x;
        node.y = pos.y;
        this.nodes.push(node);
      }
    }

    Line.prototype.update = function () {
      let spring = this.spring;
      let node = this.nodes[0];
      node.vx += (pos.x - node.x) * spring;
      node.vy += (pos.y - node.y) * spring;

      for (let i = 0; i < this.nodes.length; i++) {
        node = this.nodes[i];
        if (i > 0) {
          const prev = this.nodes[i - 1];
          node.vx += (prev.x - node.x) * spring;
          node.vy += (prev.y - node.y) * spring;
          node.vx += prev.vx * E.dampening;
          node.vy += prev.vy * E.dampening;
        }
        node.vx *= this.friction;
        node.vy *= this.friction;
        node.x += node.vx;
        node.y += node.vy;
        spring *= E.tension;
      }
    };

    Line.prototype.draw = function () {
      let x = this.nodes[0].x;
      let y = this.nodes[0].y;

      ctx.beginPath();
      ctx.moveTo(x, y);

      let i;
      for (i = 1; i < this.nodes.length - 2; i++) {
        const curr = this.nodes[i];
        const next = this.nodes[i + 1];
        x = 0.5 * (curr.x + next.x);
        y = 0.5 * (curr.y + next.y);
        ctx.quadraticCurveTo(curr.x, curr.y, x, y);
      }

      const secondLast = this.nodes[i];
      const last = this.nodes[i + 1];
      ctx.quadraticCurveTo(secondLast.x, secondLast.y, last.x, last.y);
      ctx.stroke();
      ctx.closePath();
    };

    const initLines = () => {
      lines = [];
      for (let i = 0; i < E.trails; i++) {
        lines.push(new Line(0.4 + (i / E.trails) * 0.025));
      }
    };

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const handlePointerMove = (e) => {
      if (e.touches && e.touches.length > 0) {
        pos.x = e.touches[0].clientX;
        pos.y = e.touches[0].clientY;
      } else {
        pos.x = e.clientX;
        pos.y = e.clientY;
      }
    };

    let hue = 28; // Nuansa warm amber/orange
    const render = () => {
      if (!running) return;
      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.globalCompositeOperation = "lighter";

      // Berosilasi lembut di rentang warna emas ke oranye (hue 22 - 42)
      hue = 32 + Math.sin(Date.now() * 0.002) * 10;
      ctx.strokeStyle = `hsla(${Math.round(hue)}, 95%, 55%, 0.25)`;
      ctx.lineWidth = 1.5;

      for (let i = 0; i < E.trails; i++) {
        lines[i].update();
        lines[i].draw();
      }

      animationFrameId = window.requestAnimationFrame(render);
    };

    resizeCanvas();
    initLines();
    render();

    window.addEventListener("resize", resizeCanvas);
    window.addEventListener("mousemove", handlePointerMove);
    window.addEventListener("touchmove", handlePointerMove);

    return () => {
      running = false;
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("mousemove", handlePointerMove);
      window.removeEventListener("touchmove", handlePointerMove);
    };
  }, []);
};

export default useCanvasCursor;

const style = document.createElement('style');
style.textContent = `
.confetti-piece {
  position: fixed;
  top: -18px;
  pointer-events: none;
  z-index: 1500;
  border-radius: 3px;
  animation: confettiFall var(--fall-duration, 2.8s) cubic-bezier(0.2, 0.7, 0.3, 1) forwards;
}

@keyframes confettiFall {
  0% {
    transform: translate3d(0, 0, 0) rotate(0deg);
    opacity: 1;
  }
  85% {
    opacity: 0.95;
  }
  100% {
    transform: translate3d(var(--drift-x, 40px), 108vh, 0) rotate(var(--spin, 540deg));
    opacity: 0;
  }
}
`;
document.head.appendChild(style);

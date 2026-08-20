import { css, unsafeCSS } from 'lit';
import * as foundations from '@bbva-web-components/bbva-foundations-styles';

export default css`
:host {
  display: block;
  box-sizing: border-box;
}

:host([hidden]), [hidden] {
  display: none !important;
}

*, *::before, *::after {
  box-sizing: inherit;
}

button {
  width: 2.5rem;
  height: 2.5rem;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background-color: #004481;
  color: #ffffff;
  cursor: pointer;
}
button:hover:not(:disabled) {
  background-color: #072146;
}
button:focus-visible {
  outline: 0.1875rem solid #5bbeff;
  outline-offset: 0.125rem;
}
button:disabled {
  background-color: #d3d3d3;
  color: #666666;
  cursor: not-allowed;
}

.resumen {
  padding: 1rem 1.5rem;
  background-color: #004481;
  color: #ffffff;
  text-align: center;
  box-shadow: rgba(18, 18, 18, 0.2) 0px 0.7rem 0.75rem;
  margin: 2%;
}

.resumen h3,
.progreso h3 {
  margin: 0;
  font-size: 1rem;
  font-weight: 400;
}

.acciones {
  display: flex;
  justify-content: center;
  gap: 1rem;
  padding: 1.5rem;
  background-color: #f4f5f6;
  box-shadow: rgba(18, 18, 18, 0.2) 0px 0.7rem 0.75rem;
  margin: 2%;
}

.progreso {
  padding: 1rem 1rem;
  background-color: #072146;
  color: #ffffff;
  text-align: center;
  box-shadow: rgba(18, 18, 18, 0.2) 0px 0.7rem 0.75rem;
  margin: 2%;
}

.contador {
  margin: 0.5rem 0;
  font-size: 3.5rem;
  font-weight: 600;
}

.meta {
  padding: 1rem;
  background-color: #ffffff;
  border: 1px solid #d3d3d3;
  box-shadow: rgba(18, 18, 18, 0.2) 0px 0.7rem 0.75rem;
  margin: 2%;
}

.meta-title {
  margin: 0 0 0.75rem;
  color: #121212;
  font-size: 1.125rem;
  font-weight: 600;
}

custom-input > input {
  width: 60%;
  height: 40px;
  text-align: center;
  background-color: #ffffff;
  font-size: 23px;
  border: none;
  border-bottom: black 1px solid;
  box-shadow: 0 0.25rem 0.75rem rgba(18, 18, 18, 0.2);
}
custom-input > input:disabled {
  background-color: #d3d3d3;
  color: #666666;
  cursor: not-allowed;
  box-shadow: none;
}

.acciones__progreso {
  width: 60%;
  height: 0.5rem;
  overflow: hidden;
  border: 0;
  border-radius: 0.25rem;
  background-color: #d3d3d3;
  margin: auto;
}

.acciones__progreso::-webkit-progress-bar {
  background-color: #d3d3d3;
}

.acciones__progreso::-webkit-progress-value {
  background-color: #004481;
}

.acciones__progreso::-moz-progress-bar {
  background-color: #004481;
}

.message {
  padding: 1.5rem;
  background-color: #f4f5f6;
  color: #121212;
  font-weight: 700;
}

.message-ok {
  padding: 1.5rem;
  background-color: #277a3e;
  color: #ffffff;
  font-weight: 700;
}

.message-nok {
  padding: 1.5rem;
  background-color: #b92a45;
  color: #ffffff;
  font-weight: 700;
}

.message,
.message-ok,
.message-nok {
  animation: notification-enter 320ms ease-out both;
}

@keyframes notification-enter {
  from {
    opacity: 0;
    transform: translateY(1rem);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.message-ok,
.message-nok {
  margin: 0.5rem 1rem;
  box-shadow: 0 0.25rem 0.75rem rgba(18, 18, 18, 0.2);
}
`;

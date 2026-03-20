import { BaseView } from '../../../core/BaseView.js'
import { LandingViewModel } from '../viewmodels/LandingViewModel.js'

export class LandingView extends BaseView {
  constructor({ container }) {
    super({ container })
    this.viewModel = new LandingViewModel()
  }

  render() {
    return `
      <div class="landing">
        <div class="landing__glass-card">
          <h1 class="landing__title">${this.viewModel.title}</h1>
          <p class="landing__subtitle">${this.viewModel.subtitle}</p>
          <button id="landing-login-btn" class="landing__btn">
            Iniciar sesión
          </button>
        </div>
      </div>
    `
  }

  _bindViewModel() {
    // Escucha cambios del ViewModel y re-renderiza si ocurren
    this.viewModel._subscribe(() => {
      this.reMount() // Dependiendo de cómo funcione BaseView (asumiendo reMount o actualizando innerHTML)
    })
  }

  _bindEvents() {
    const btn = document.getElementById('landing-login-btn')
    if (btn) {
      btn.addEventListener('click', () => {
        this.viewModel.goToLogin()
      })
    }
  }
}

import { BaseViewModel } from '../../../core/BaseViewModel.js'
import { LandingModel } from '../models/LandingModel.js'
import { eventBus } from '../../../shared/utils/eventBus.js'

export class LandingViewModel extends BaseViewModel {
  constructor() {
    super()
    this.model = new LandingModel()
  }

  get title() {
    return this.model.get('title')
  }

  get subtitle() {
    return this.model.get('subtitle')
  }

  goToLogin() {
    eventBus.emit('navigation:goToLogin')
  }
}

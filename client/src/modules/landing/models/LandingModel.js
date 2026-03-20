import { BaseModel } from '../../../core/BaseModel.js'

export class LandingModel extends BaseModel {
  defaults() {
    return {
      title: 'Desarrollo Modular MVVM',
      subtitle: 'Una arquitectura robusta preparada para equipos de alto rendimiento, construida sobre Vanilla JS.'
    }
  }

  validate(data) {
    const errors = {}
    if (!data.title) errors.title = 'El título es requerido'
    return errors
  }
}

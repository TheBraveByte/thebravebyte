import type { InjectionKey, Ref } from 'vue'

export const bentoFilter: InjectionKey<Ref<string>> = Symbol('bento-filter')

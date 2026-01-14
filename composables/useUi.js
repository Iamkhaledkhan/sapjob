import { useUiStore } from '~/store/ui'

export const useUi = () => {
  const uiStore = useUiStore()

  const toggleMobileMenu = () => {
    uiStore.toggleMobileMenu()
  }

  const closeMobileMenu = () => {
    uiStore.closeMobileMenu()
  }

  return {
    mobileMenuOpen: computed(() => uiStore.mobileMenuOpen),
    toggleMobileMenu,
    closeMobileMenu,
  }
}

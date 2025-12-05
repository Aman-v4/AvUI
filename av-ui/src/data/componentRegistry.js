// Import all preview components
import HamburgerNavbarPreview from '../components/navbars/hamburger-navbar/HamburgerNavbarPreview'
import BasicNavbarPreview from '../components/navbars/basic-navbar/BasicNavbarPreview'
import LoginNavbarPreview from '../components/navbars/login-navbar/LoginNavbarPreview'
import DropdownNavbarPreview from '../components/navbars/dropdown-navbar/DropdownNavbarPreview'

import ButtonOnePreview from '../components/buttons/button-one/ButtonOnePreview'
import ButtonTwoPreview from '../components/buttons/button-two/ButtonTwoPreview'
import ButtonThreePreview from '../components/buttons/button-three/ButtonThreePreview'
import ButtonFourPreview from '../components/buttons/button-four/ButtonFourPreview'
import ButtonFivePreview from '../components/buttons/button-five/ButtonFivePreview'

import ModernCtaPreview from '../components/cta/modern-cta/ModernCtaPreview'
import GradientCtaPreview from '../components/cta/gradient-cta/GradientCtaPreview'
import AnimatedCtaPreview from '../components/cta/animated-cta/AnimatedCtaPreview'
import GlassmorphismCtaPreview from '../components/cta/glassmorphism-cta/GlassmorphismCtaPreview'

import ModernTogglePreview from '../components/toggle-buttons/modern-toggle/ModernTogglePreview'
import AnimatedTogglePreview from '../components/toggle-buttons/animated-toggle/AnimatedTogglePreview'
import GlassmorphismTogglePreview from '../components/toggle-buttons/glassmorphism-toggle/GlassmorphismTogglePreview'
import MinimalTogglePreview from '../components/toggle-buttons/minimal-toggle/MinimalTogglePreview'
import NeonTogglePreview from '../components/toggle-buttons/neon-toggle/NeonTogglePreview'

import BasicFooterPreview from '../components/footers/basic-footer/BasicFooterPreview'


// Import all documentation
import hamburgerNavbarDocs from '../components/navbars/hamburger-navbar/documentation.json'
import basicNavbarDocs from '../components/navbars/basic-navbar/documentation.json'
import loginNavbarDocs from '../components/navbars/login-navbar/documentation.json'
import dropdownNavbarDocs from '../components/navbars/dropdown-navbar/documentation.json'

import buttonOneDocs from '../components/buttons/button-one/documentation.json'
import buttonTwoDocs from '../components/buttons/button-two/documentation.json'
import buttonThreeDocs from '../components/buttons/button-three/documentation.json'
import buttonFourDocs from '../components/buttons/button-four/documentation.json'
import buttonFiveDocs from '../components/buttons/button-five/documentation.json'

import modernCtaDocs from '../components/cta/modern-cta/documentation.json'
import gradientCtaDocs from '../components/cta/gradient-cta/documentation.json'
import animatedCtaDocs from '../components/cta/animated-cta/documentation.json'
import glassmorphismCtaDocs from '../components/cta/glassmorphism-cta/documentation.json'

import modernToggleDocs from '../components/toggle-buttons/modern-toggle/documentation.json'
import animatedToggleDocs from '../components/toggle-buttons/animated-toggle/documentation.json'
import glassmorphismToggleDocs from '../components/toggle-buttons/glassmorphism-toggle/documentation.json'
import minimalToggleDocs from '../components/toggle-buttons/minimal-toggle/documentation.json'

import basicFooterDocs from '../components/footers/basic-footer/documentation.json'


export const componentRegistry = {
  // Navbars
  'hamburger-navbar': {
    id: 'hamburger-navbar',
    name: 'Hamburger Navbar',
    title: 'HAMBURGER NAVBAR',
    description: 'Animated hamburger menu with circle expansion',
    PreviewComponent: HamburgerNavbarPreview,
    documentation: hamburgerNavbarDocs
  },
  'basic-navbar': {
    id: 'basic-navbar',
    name: 'Basic Navbar',
    title: 'BASIC NAVBAR',
    description: 'Clean and responsive navigation bar',
    PreviewComponent: BasicNavbarPreview,
    documentation: basicNavbarDocs
  },
  'login-navbar': {
    id: 'login-navbar',
    name: 'Login Navbar',
    title: 'LOGIN NAVBAR',
    description: 'Navigation with integrated authentication buttons',
    PreviewComponent: LoginNavbarPreview,
    documentation: loginNavbarDocs
  },
  'dropdown-navbar': {
    id: 'dropdown-navbar',
    name: 'Dropdown Navbar',
    title: 'DROPDOWN NAVBAR',
    description: 'Navigation with dropdown menus and animations',
    PreviewComponent: DropdownNavbarPreview,
    documentation: dropdownNavbarDocs
  },

  // Buttons
  'button-one': {
    id: 'button-one',
    name: 'Button One',
    title: 'BUTTON ONE',
    description: '3D push button with realistic depth and press effects',
    PreviewComponent: ButtonOnePreview,
    documentation: buttonOneDocs
  },
  'button-two': {
    id: 'button-two',
    name: 'Button Two',
    title: 'BUTTON TWO',
    description: 'Dynamic animated gradients with color transitions',
    PreviewComponent: ButtonTwoPreview,
    documentation: buttonTwoDocs
  },
  'button-three': {
    id: 'button-three',
    name: 'Button Three',
    title: 'BUTTON THREE',
    description: 'Interactive animations with engaging effects',
    PreviewComponent: ButtonThreePreview,
    documentation: buttonThreeDocs
  },
  'button-four': {
    id: 'button-four',
    name: 'Button Four',
    title: 'BUTTON FOUR',
    description: 'Neon-style luminous effects with intense glows',
    PreviewComponent: ButtonFourPreview,
    documentation: buttonFourDocs
  },
  'button-five': {
    id: 'button-five',
    name: 'Button Five',
    title: 'BUTTON FIVE',
    description: 'Shape-shifting interactive elements',
    PreviewComponent: ButtonFivePreview,
    documentation: buttonFiveDocs
  },

  // CTA Components
  'modern-cta': {
    id: 'modern-cta',
    name: 'Modern CTA',
    title: 'MODERN CTA',
    description: 'Contemporary call-to-action with gradient text',
    PreviewComponent: ModernCtaPreview,
    documentation: modernCtaDocs
  },
  'gradient-cta': {
    id: 'gradient-cta',
    name: 'Gradient CTA',
    title: 'GRADIENT CTA',
    description: 'Dynamic gradient backgrounds with smooth transitions',
    PreviewComponent: GradientCtaPreview,
    documentation: gradientCtaDocs
  },
  'animated-cta': {
    id: 'animated-cta',
    name: 'Animated CTA',
    title: 'ANIMATED CTA',
    description: 'Advanced animations with rotating text effects',
    PreviewComponent: AnimatedCtaPreview,
    documentation: animatedCtaDocs
  },
  'glassmorphism-cta': {
    id: 'glassmorphism-cta',
    name: 'Glassmorphism CTA',
    title: 'GLASSMORPHISM CTA',
    description: 'Frosted glass effects with transparency layers',
    PreviewComponent: GlassmorphismCtaPreview,
    documentation: glassmorphismCtaDocs
  },

  // Toggle Buttons
  'modern-toggle': {
    id: 'modern-toggle',
    name: 'Modern Toggle',
    title: 'MODERN TOGGLE',
    description: 'Contemporary toggle with smooth animations',
    PreviewComponent: ModernTogglePreview,
    documentation: modernToggleDocs
  },
  'animated-toggle': {
    id: 'animated-toggle',
    name: 'Animated Toggle',
    title: 'ANIMATED TOGGLE',
    description: 'Shape morphing with energy effects',
    PreviewComponent: AnimatedTogglePreview,
    documentation: animatedToggleDocs
  },
  'glassmorphism-toggle': {
    id: 'glassmorphism-toggle',
    name: 'Glassmorphism Toggle',
    title: 'GLASSMORPHISM TOGGLE',
    description: 'Premium glass effects with backdrop blur',
    PreviewComponent: GlassmorphismTogglePreview,
    documentation: glassmorphismToggleDocs
  },
  'minimal-toggle': {
    id: 'minimal-toggle',
    name: 'Minimal Toggle',
    title: 'MINIMAL TOGGLE',
    description: 'Clean design with purposeful simplicity',
    PreviewComponent: MinimalTogglePreview,
    documentation: minimalToggleDocs
  },

  // Footers
  'basic-footer': {
    id: 'basic-footer',
    name: 'Basic Footer',
    title: 'BASIC FOOTER',
    description: 'Simple and clean footer design',
    PreviewComponent: BasicFooterPreview,
    documentation: basicFooterDocs
  }
}

export const components = Object.values(componentRegistry).map(component => ({
  id: component.id,
  name: component.name,
  description: component.description
}))
export const cn = (...classes) => {
  return classes.filter(Boolean).join(' ')
}

export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return re.test(email)
}

export const validatePassword = (password) => {
  return password && password.length >= 6
}

export const generateMockBio = (name) => {
  const bios = [
    `${name} is a passionate developer with expertise in creating beautiful and functional web applications.`,
    `Creative developer focused on building user-centric experiences. ${name} specializes in modern web technologies.`,
    `${name} is a full-stack developer with a keen eye for design and a passion for clean code.`,
    `Product-focused developer who loves turning ideas into reality. Meet ${name}.`,
  ]
  return bios[Math.floor(Math.random() * bios.length)]
}

export const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

export const downloadJSON = (data, filename = 'portfolio.json') => {
  const element = document.createElement('a')
  element.setAttribute(
    'href',
    'data:text/plain;charset=utf-8,' + encodeURIComponent(JSON.stringify(data, null, 2))
  )
  element.setAttribute('download', filename)
  element.style.display = 'none'
  document.body.appendChild(element)
  element.click()
  document.body.removeChild(element)
}

export const copyToClipboard = async (text) => {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch (err) {
    return false
  }
}

export const getInitials = (name) => {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}


const SANITY_PROJECT_ID = '3ndofg6z'
const SANITY_DATASET = 'production'
const SANITY_API_VERSION = '2025-01-01'

async function loadSanityContent() {
  const query = encodeURIComponent(
    '*[_id == "siteContent"][0]'
  )

  const url =
    `https://${SANITY_PROJECT_ID}.apicdn.sanity.io/v${SANITY_API_VERSION}/data/query/${SANITY_DATASET}?query=${query}`

  try {
    const response = await fetch(url)

    if (!response.ok) {
      throw new Error(`Sanity HTTP error: ${response.status}`)
    }

    const data = await response.json()

    console.log('SANITY: подключение успешно')
    console.log('Содержимое сайта:', data.result)

const content = data.result

// Промо-блок
const promo = document.querySelector('.promo')

if (promo) {
  if (content.promoEnabled) {
    promo.style.display = ''

    const label = promo.querySelector('.promo-label')
    const title = promo.querySelector('.promo-title')
    const description = promo.querySelector('.promo-description')
    const button = promo.querySelector('.promo-button')

    if (label) label.textContent = content.promoLabel || ''
    if (title) title.textContent = content.promoTitle || ''
    if (description) description.textContent = content.promoDescription || ''

    if (button && content.promoButtonText && content.promoButtonLink) {
      button.textContent = content.promoButtonText
      button.href = content.promoButtonLink
      button.style.display = ''
    }
  } else {
    promo.style.display = 'none'
  }
}

// Управление видимостью разделов
if (content.sectionVisibility) {
  const sections = {
    hero: '.hero',
    story: '.story',
    product: '.product',
    composition: '.composition',
    gallery: '.gallery',
    detail: '.detail-scene',
    production: '.production',
    advantages: '.advantages',
    certificates: '.certificates',
    delivery: '.delivery',
  }

  Object.entries(sections).forEach(([key, selector]) => {
    const section = document.querySelector(selector)

    if (section && content.sectionVisibility[key] === false) {
      section.style.display = 'none'
    }
  })
}

// Фоновое изображение Hero
if (content.heroImage?.asset?._ref) {
  const image = document.querySelector('.hero-image')

  const imageUrl = `https://cdn.sanity.io/images/3ndofg6z/production/${content.heroImage.asset._ref
    .replace('image-', '')
    .replace(/-(\w+)$/, '.$1')}`

  if (image) {
    image.style.backgroundImage = `url("${imageUrl}")`
  }
}

if (!content) return null

// Категория Hero
if (content.heroCategory) {
  const category = document.querySelector('.hero-category')
  if (category) category.textContent = content.heroCategory
}

// Заголовок Hero
if (content.heroTitle) {
  const title = document.querySelector('.hero-content h1')
  if (title) {
    title.textContent = content.heroTitle
    title.style.whiteSpace = 'pre-line'
  }
}

// Подзаголовок Hero
if (content.heroSubtitle) {
  const subtitle = document.querySelector('.hero-content p')
  if (subtitle) subtitle.textContent = content.heroSubtitle
}

// Заголовок блока История
if (content.storyTitle) {
  const title = document.querySelector('.story-title h2')
  if (title) {
    title.textContent = content.storyTitle
    title.style.whiteSpace = 'pre-line'
  }
}

// Изображение блока История
if (content.storyImage?.asset?._ref) {
  const image = document.querySelector('.story-image img')

  const imageUrl = `https://cdn.sanity.io/images/3ndofg6z/production/${content.storyImage.asset._ref
    .replace('image-', '')
    .replace(/-(\w+)$/, '.$1')}`

  if (image) {
    image.src = imageUrl
  }
}

// Текст блока История
if (content.storyParagraphs?.length) {
  const paragraphs = document.querySelectorAll('.story-text p')

  content.storyParagraphs.forEach((text, index) => {
    if (paragraphs[index]) {
      paragraphs[index].textContent = text
    }
  })
}

// Заголовок блока Продукт
if (content.productTitle) {
  const title = document.querySelector('.product .section-header h2')
  if (title) {
    title.textContent = content.productTitle
  }
}

// Описание блока Продукт
if (content.productDescription) {
  const description = document.querySelector('.product .section-header p')
  if (description) {
    description.textContent = content.productDescription
  }
}

// Карточки блока Продукт
if (content.productFeatures?.length) {
  const cards = document.querySelectorAll('.product .feature-card')

  content.productFeatures.forEach((feature, index) => {
    if (cards[index]) {
      const icon = cards[index].querySelector('.feature-icon')
      const title = cards[index].querySelector('h3')
      const description = cards[index].querySelector('p')

      if (icon) icon.textContent = feature.icon || ''
      if (title) title.textContent = feature.title || ''
      if (description) description.textContent = feature.description || ''
    }
  })
}

// Заголовок блока Состав
if (content.compositionTitle) {
  const title = document.querySelector('.composition .section-header h2')
  if (title) {
    title.textContent = content.compositionTitle
  }
}

// Элементы блока Состав
if (content.compositionItems?.length) {
  const items = document.querySelectorAll('.composition .composition-item')

  content.compositionItems.forEach((item, index) => {
    if (items[index]) {
      const number = items[index].querySelector('span')
      const title = items[index].querySelector('h3')
      const description = items[index].querySelector('p')
      const image = items[index].querySelector('.composition-image')

      if (number) number.textContent = item.number || ''
      if (title) title.textContent = item.title || ''
      if (description) description.textContent = item.description || ''

      if (item.image?.asset?._ref && image) {
        const imageUrl = `https://cdn.sanity.io/images/3ndofg6z/production/${item.image.asset._ref
          .replace('image-', '')
          .replace(/-(\w+)$/, '.$1')}`

        image.src = imageUrl
      }
    }
  })
}

// Заголовок блока Галерея
if (content.galleryTitle) {
  const title = document.querySelector('.gallery .section-header h2')
  if (title) {
    title.textContent = content.galleryTitle
  }
}

// Описание блока Галерея
if (content.galleryDescription) {
  const description = document.querySelector('.gallery .section-header p')
  if (description) {
    description.textContent = content.galleryDescription
  }
}

// Фотографии блока Галерея
if (content.galleryImages?.length) {
  const images = document.querySelectorAll('.gallery-grid img')

  content.galleryImages.forEach((item, index) => {
    if (images[index] && item?.asset?._ref) {
      const imageUrl = `https://cdn.sanity.io/images/3ndofg6z/production/${item.asset._ref
        .replace('image-', '')
        .replace(/-(\w+)$/, '.$1')}`

      images[index].src = imageUrl
    }
  })
}

// Изображение блока Детальная сцена
if (content.detailImage?.asset?._ref) {
  const image = document.querySelector('.detail-image img')

  const imageUrl = `https://cdn.sanity.io/images/3ndofg6z/production/${content.detailImage.asset._ref
    .replace('image-', '')
    .replace(/-(\w+)$/, '.$1')}`

  if (image) {
    image.src = imageUrl
  }
}

// Текст блока Детальная сцена
if (content.detailText) {
  const text = document.querySelector('.detail-content p')
  if (text) {
    text.textContent = content.detailText
  }
}

// Заголовок блока Производство
if (content.productionTitle) {
  const title = document.querySelector('.production-content h2')
  if (title) {
    title.textContent = content.productionTitle
    title.style.whiteSpace = 'pre-line'
  }
}

// Текст блока Производство
if (content.productionParagraphs?.length) {
  const paragraphs = document.querySelectorAll('.production-content p')

  content.productionParagraphs.forEach((text, index) => {
    if (paragraphs[index]) {
      paragraphs[index].textContent = text
    }
  })
}

// Видео блока Производство
if (content.productionVideo?.asset?._ref) {
  const video = document.querySelector('.production-video video')
  const source = video?.querySelector('source')

  const videoUrl = `https://cdn.sanity.io/files/3ndofg6z/production/${content.productionVideo.asset._ref
    .replace('file-', '')
    .replace(/-(\w+)$/, '.$1')}`

  if (source) {
    source.src = videoUrl
    video.load()
  }
}

// Заголовок блока Преимущества
if (content.advantagesTitle) {
  const title = document.querySelector('.advantages .section-header h2')
  if (title) {
    title.textContent = content.advantagesTitle
    title.style.whiteSpace = 'pre-line'
  }
}

// Карточки блока Преимущества
if (content.advantages?.length) {
  const cards = document.querySelectorAll('.advantages-grid .advantage')

  content.advantages.forEach((item, index) => {
    if (cards[index]) {
      const title = cards[index].querySelector('h3')
      const description = cards[index].querySelector('p')

      if (title) title.textContent = item.title || ''
      if (description) description.textContent = item.description || ''
    }
  })
}

// Заголовок блока Сертификаты
if (content.certificatesTitle) {
  const title = document.querySelector('.certificates .section-header h2')
  if (title) {
    title.textContent = content.certificatesTitle
    title.style.whiteSpace = 'pre-line'
  }
}

// Описание блока Сертификаты
if (content.certificatesDescription) {
  const description = document.querySelector('.certificates .section-header p')
  if (description) {
    description.textContent = content.certificatesDescription
  }
}

// Документы и сертификаты
if (content.certificates?.length) {
  const container = document.querySelector('.certificates-grid')

  if (container) {
    container.innerHTML = ''

    content.certificates.forEach((item) => {
      const card = document.createElement('a')
      card.className = 'certificate-card'
      card.target = '_blank'
      card.rel = 'noopener noreferrer'

      if (item.file?.asset?._ref) {
        const fileRef = item.file.asset._ref
        const extension = fileRef.match(/-(\w+)$/)?.[1] || 'pdf'
        card.href = `https://cdn.sanity.io/files/3ndofg6z/production/${fileRef.replace('file-', '').replace(/-(\w+)$/, `.${extension}`)}`
      }

      if (item.preview?.asset?._ref) {
        const imageRef = item.preview.asset._ref
        const imageUrl = `https://cdn.sanity.io/images/3ndofg6z/production/${imageRef.replace('image-', '').replace(/-(\w+)$/, '.$1')}`

        const image = document.createElement('img')
        image.src = imageUrl
        image.alt = item.title || 'Превью документа'
        card.appendChild(image)
      }

      const title = document.createElement('span')
      title.textContent = item.title || 'Документ'
      card.appendChild(title)

      container.appendChild(card)
    })
  }
}

// Заголовок блока Доставка
if (content.deliveryTitle) {
  const title = document.querySelector('.delivery h2')
  if (title) {
    title.textContent = content.deliveryTitle
    title.style.whiteSpace = 'pre-line'
  }
}

// Описание блока Доставка
if (content.deliveryText) {
  const text = document.querySelector('.delivery p')
  if (text) {
    text.textContent = content.deliveryText
  }
}

// Карта Яндекс
if (content.mapLink) {
  const map = document.querySelector('.map-placeholder iframe')
  if (map) {
    map.src = content.mapLink
  }
}

// Заголовок контактного блока
if (content.contactTitle) {
  const title = document.querySelector('.contact-box h2')
  if (title) {
    title.textContent = content.contactTitle
    title.style.whiteSpace = 'pre-line'
  }
}

// Описание контактного блока
if (content.contactDescription) {
  const description = document.querySelector('.contact-box > p')
  if (description) {
    description.textContent = content.contactDescription
  }
}

// Текст кнопки контактной формы
if (content.contactButton) {
  const button = document.querySelector('#contact-form button')
  if (button) {
    button.textContent = content.contactButton
  }
}

// Сообщение после отправки формы
if (content.contactSuccessMessage) {
  const message = document.querySelector('#success-message')
  if (message) {
    message.textContent = content.contactSuccessMessage
    message.style.whiteSpace = 'pre-line'
  }
}

// Контакты из Sanity
async function loadSanitySettings() {
  const query = encodeURIComponent('*[_id == "siteSettings"][0]')

  const url =
    `https://${SANITY_PROJECT_ID}.apicdn.sanity.io/v${SANITY_API_VERSION}/data/query/${SANITY_DATASET}?query=${query}`

  try {
    const response = await fetch(url)
    if (!response.ok) throw new Error(`Sanity HTTP error: ${response.status}`)

    const data = await response.json()
    const settings = data.result

    if (!settings) return

    // SEO — заголовок сайта
    if (settings.seoTitle) {
      document.title = settings.seoTitle
    }

    // SEO — описание сайта
    if (settings.seoDescription) {
      const description = document.querySelector('meta[name="description"]')
      if (description) {
        description.content = settings.seoDescription
      }
    }

    if (settings.phone) {
      const phone = document.querySelector('.footer-phone')
      if (phone) {
        phone.textContent = `Телефон — ${settings.phone}`
        phone.href = `tel:${settings.phone.replace(/[^\d+]/g, '')}`
      }
    }

    if (settings.email) {
      const email = document.querySelector('.footer-email')
      if (email) {
        email.textContent = `Email — ${settings.email}`
        email.href = `mailto:${settings.email}`
      }
    }

    if (settings.address) {
      const address = document.querySelector('.footer-address')
      if (address) {
        address.textContent = `Адрес — ${settings.address}`
      }
    }

  } catch (error) {
    console.error('SANITY: ошибка загрузки настроек', error)
  }
}

loadSanitySettings()

    return data.result
  } catch (error) {
    console.error('SANITY: ошибка подключения', error)
    return null
  }
}

document.addEventListener('DOMContentLoaded', () => {
  loadSanityContent()
})

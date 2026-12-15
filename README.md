# HTML Performance: How to Load Pages Faster ⚡

![HTML Performance: How to Load Pages Faster](cover.png)

> defer vs async, lazy loading, fetchpriority, preconnect, image sizes and a clean head: faster pages with HTML alone.

📖 Read on the blog: [blog.zimin.dev/html-performance-load-pages-faster](https://blog.zimin.dev/html-performance-load-pages-faster/)

▶️ Live demo: [zimindev.github.io/blog-html-performance](https://zimindev.github.io/blog-html-performance/)

Hi, friends! You can speed up a page even before touching the server or CSS. A few HTML attributes tell the browser what is important and what can wait.

## Scripts: defer and async

```html
<!-- stops the page until it is loaded and run -->
<script src="app.js"></script>

<!-- loads in parallel, runs after the HTML, keeps the order -->
<script src="app.js" defer></script>

<!-- loads in parallel, runs as soon as it is ready -->
<script src="analytics.js" async></script>
```

Use `defer` for your own scripts and `async` for independent ones, such as analytics. A script with `type="module"` behaves like `defer` by default.

## The main image: first

The largest image of the first screen often determines LCP, one of the Core Web Vitals. Say that it is important:

```html
<img src="hero.webp" width="1600" height="900"
     alt="Our coffee shop" fetchpriority="high">
```

## The other images: later

```html
<img src="photo.webp" width="800" height="600"
     alt="Coffee beans" loading="lazy" decoding="async">
```

Never put `loading="lazy"` on the main image. It is one of the most common reasons for a slow first screen.

## width and height against jumps

In the demo, press the button and compare: on the left the space is reserved, and on the right the text jumps.

```html
<button type="button" id="load">Load the images</button>

<div class="compare">
  <div>
    <h3>With sizes</h3>
    <img data-src="photo.svg" width="900" height="500" alt="Mountains">
    <p>I stay in place.</p>
  </div>
  <div>
    <h3>Without sizes</h3>
    <img data-src="photo.svg" alt="Mountains">
    <p>I jump down.</p>
  </div>
</div>
```

```css
.compare {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.compare img {
  display: block;
  width: 100%;
  height: auto;
  background: #21262d;
}
```

```javascript
document.querySelector('#load').addEventListener('click', () => {
  document.querySelectorAll('img[data-src]').forEach((img) => {
    img.src = img.dataset.src;
  });
});
```

## Prepare connections in advance

```html
<!-- connect to the server that will definitely be needed -->
<link rel="preconnect" href="https://cdn.example.com" crossorigin>

<!-- load a file the browser would find too late -->
<link rel="preload" href="/fonts/main.woff2" as="font" type="font/woff2" crossorigin>
```

Choose one or two of the most important resources. If everything is important, nothing is.

## Modern formats with a fallback

```html
<picture>
  <source srcset="photo.avif" type="image/avif">
  <source srcset="photo.webp" type="image/webp">
  <img src="photo.jpg" width="1200" height="800" alt="Coffee shop">
</picture>
```

## Checklist

- Scripts have `defer` or `async`.
- All images have `width` and `height`.
- The main image is without `lazy`, the rest are with it.
- The HTML has no hundreds of unnecessary nested `div`s.
- Measured in [PageSpeed Insights](https://pagespeed.web.dev/) before and after.

## Code examples

The demo is in `index.html` and `style.css`. All snippets from the article as separate files:

- [01-scripts-defer-and-async.html](examples/01-scripts-defer-and-async.html)
- [02-the-main-image-first.html](examples/02-the-main-image-first.html)
- [03-the-other-images-later.html](examples/03-the-other-images-later.html)
- [04-width-and-height-against-jumps.html](examples/04-width-and-height-against-jumps.html)
- [05-width-and-height-against-jumps.css](examples/05-width-and-height-against-jumps.css)
- [06-width-and-height-against-jumps.js](examples/06-width-and-height-against-jumps.js)
- [07-prepare-connections-in-advance.html](examples/07-prepare-connections-in-advance.html)
- [08-modern-formats-with-a-fallback.html](examples/08-modern-formats-with-a-fallback.html)

---

Author: [Sasha Zimin](https://zimin.dev) · Blog: [blog.zimin.dev](https://blog.zimin.dev)

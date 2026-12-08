const c=n=>`rgb(var(--${n}) / <alpha-value>)`
export default {content:['./index.html','./src/**/*.{ts,tsx}'],theme:{extend:{
colors:{bg:c('bg'),card:c('card'),accent:c('accent'),cream:c('cream'),gold:c('gold')},
fontFamily:{display:['"Cormorant Garamond"','Georgia','serif'],body:['Inter','system-ui','sans-serif']}}},plugins:[]}

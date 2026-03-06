const app = Vue.createApp({
    data(){
        return{
            links: [
                {text: 'Trang chủ', url: '/shopbansach/templates/home.html', active: true},
                {text: 'Giới thiệu', url: '/shopbansach/templates/about.html', active: false},
                {text: 'Sản phẩm', url: '/shopbansach/templates/product.html', active: false},
                {text: 'Tin tức', url: '/shopbansach/templates/news.html', active: false},
                {text: 'Liên hệ', url: '/shopbansach/templates/contact.html', active: false}
            ]
        }
    },
    method: {
        changeActive(item){
            item.active = !item.active;
        }
    }
}).mount('#app');
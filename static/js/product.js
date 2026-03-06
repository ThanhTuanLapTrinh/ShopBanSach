const app = Vue.createApp({
    data(){
        return{
            books: [],
            keyword: '',
            publishers: [],
            links: ['Trang chủ', 'Giới thiệu', 'Sản phẩm', 'Tin tức', 'Liên hệ'],
            active: true
        }
    },
    computed:{
        filteredBooks() {
            return this.books.filter(b =>
                b.title.toLowerCase().includes(this.keyword.toLowerCase()) &&
                (this.publishers.length === 0 || this.publishers.includes(b.publisher))
            );
        }
    },
    method: {
        formatPrice(price) {
            return price.toLocaleString('vi-VN') + 'đ';
        },

        changeActive(item){
            item.active = !item.active;
        },

        addToCart(book) {
            let cart = JSON.parse(localStorage.getItem('cart')) || [];
            cart.push({ ...book, quantity: 1 });
            localStorage.setItem('cart', JSON.stringify(cart));
            alert('Đã thêm vào giỏ hàng');
        }
    }
}).mount('#app');
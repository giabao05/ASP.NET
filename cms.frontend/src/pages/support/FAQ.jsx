import React, { useState } from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';

const FAQ = () => {
    const [activeIndex, setActiveIndex] = useState(0);

    const faqs = [
        {
            question: "1. Cửa hàng bán những sản phẩm gì?",
            answer: "Chúng tôi chuyên cung cấp và phân phối các loại chuột máy tính chính hãng chất lượng cao, phục vụ mọi nhu cầu của người dùng. Sản phẩm của chúng tôi đa dạng từ chuột gaming cao cấp dành cho game thủ chuyên nghiệp, chuột văn phòng tiện dụng với thiết kế công thái học, đến các dòng chuột không dây nhỏ gọn, hiện đại. Tất cả sản phẩm đều đến từ các thương hiệu công nghệ hàng đầu thế giới như Logitech, Razer, Corsair, SteelSeries, Asus, v.v., đảm bảo mang đến cho bạn trải nghiệm tuyệt vời và độ bền bỉ vượt thời gian."
        },
        {
            question: "2. Cửa hàng có ship COD (giao hàng nhận tiền) không?",
            answer: "Có, BaoCMS SHOP thấu hiểu sự tiện lợi của khách hàng nên chúng tôi hỗ trợ dịch vụ vận chuyển COD (Cash On Delivery) trên phạm vi toàn quốc. Khi đặt hàng, bạn không cần phải thanh toán trước. Đội ngũ vận chuyển sẽ giao hàng đến tận tay bạn. Bạn hoàn toàn có quyền kiểm tra kỹ lưỡng tình trạng bao bì, tem nhãn của sản phẩm trước khi tiến hành thanh toán tiền mặt trực tiếp cho nhân viên giao hàng. Thời gian giao hàng dự kiến từ 1-3 ngày đối với nội thành và 3-5 ngày đối với các tỉnh thành khác."
        },
        {
            question: "3. Sản phẩm có phải hàng chính hãng không và chính sách bảo hành thế nào?",
            answer: "Chúng tôi cam kết 100% sản phẩm được bán ra tại hệ thống cửa hàng đều là hàng chính hãng, nguyên seal, mới 100% và có đầy đủ giấy tờ, tem mác bảo hành hợp lệ từ nhà sản xuất cũng như nhà phân phối tại Việt Nam. Về chính sách bảo hành, tất cả sản phẩm đều được áp dụng bảo hành 1 đổi 1 trong vòng 30 ngày đầu tiên nếu phát sinh lỗi từ nhà sản xuất. Sau đó, sản phẩm sẽ được bảo hành theo tiêu chuẩn (từ 12 đến 24 tháng tùy hãng) tại các trung tâm bảo hành ủy quyền hoặc trực tiếp thông qua cửa hàng của chúng tôi."
        },
        {
            question: "4. Tôi có thể đổi trả sản phẩm nếu không ưng ý không?",
            answer: "Để đảm bảo quyền lợi tốt nhất cho người tiêu dùng, chúng tôi áp dụng chính sách đổi trả linh hoạt. Nếu sản phẩm bạn mua về không đúng như mong đợi hoặc không tương thích với thiết bị của mình, bạn có thể yêu cầu đổi sang một mẫu sản phẩm khác trong vòng 7 ngày kể từ ngày nhận hàng. Vui lòng đảm bảo sản phẩm còn nguyên vẹn, không bị xước xát, giữ nguyên hộp đựng và đầy đủ phụ kiện đi kèm. Đối với các sản phẩm bị lỗi do quá trình sử dụng không đúng cách (rơi vỡ, vào nước), chúng tôi xin phép từ chối hỗ trợ đổi trả."
        }
    ];

    const toggleAccordion = (index) => {
        if (activeIndex === index) {
            setActiveIndex(-1);
        } else {
            setActiveIndex(index);
        }
    };

    return (
        <div className="faq-page d-flex flex-column" style={{ backgroundColor: '#f8f9fa' }}>
            <Header />
            <div className="container py-5 flex-grow-1" style={{ maxWidth: '900px' }}>
                <h2 className="fw-bold mb-4">Câu hỏi thường gặp (FAQ)</h2>
                
                <div className="card shadow-sm border-0 rounded-3">
                    {faqs.map((faq, index) => (
                        <div key={index} className={`border-bottom ${index === faqs.length - 1 ? 'border-0' : ''}`}>
                            <div 
                                className={`p-3 d-flex justify-content-between align-items-center`}
                                style={{ 
                                    cursor: 'pointer',
                                    backgroundColor: activeIndex === index ? '#e0e7ff' : '#ffffff',
                                    color: activeIndex === index ? '#1e3a8a' : '#212529',
                                    borderTopLeftRadius: index === 0 ? '0.5rem' : '0',
                                    borderTopRightRadius: index === 0 ? '0.5rem' : '0',
                                    borderBottomLeftRadius: (index === faqs.length - 1 && activeIndex !== index) ? '0.5rem' : '0',
                                    borderBottomRightRadius: (index === faqs.length - 1 && activeIndex !== index) ? '0.5rem' : '0',
                                    transition: 'background-color 0.3s ease'
                                }}
                                onClick={() => toggleAccordion(index)}
                            >
                                <span className="fw-bold" style={{ fontSize: '1rem' }}>{faq.question}</span>
                                <span>
                                    {activeIndex === index ? (
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-chevron-up" viewBox="0 0 16 16">
                                            <path fillRule="evenodd" d="M7.646 4.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1-.708.708L8 5.707l-5.646 5.647a.5.5 0 0 1-.708-.708l6-6z"/>
                                        </svg>
                                    ) : (
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-chevron-down text-muted" viewBox="0 0 16 16">
                                            <path fillRule="evenodd" d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708z"/>
                                        </svg>
                                    )}
                                </span>
                            </div>
                            
                            {activeIndex === index && (
                                <div className="p-4 bg-white" style={{ 
                                    borderBottomLeftRadius: index === faqs.length - 1 ? '0.5rem' : '0',
                                    borderBottomRightRadius: index === faqs.length - 1 ? '0.5rem' : '0'
                                }}>
                                    <p className="mb-0 text-secondary" style={{ fontSize: '0.95rem', lineHeight: '1.7' }}>
                                        {faq.answer}
                                    </p>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default FAQ;

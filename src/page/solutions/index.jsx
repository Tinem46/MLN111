import React, { useEffect } from 'react';
import { Card, Row, Col, Typography, Timeline, Avatar, Statistic, Divider, Progress } from 'antd';
import {
    BookOutlined,
    TeamOutlined,
    TrophyOutlined,
    GlobalOutlined,
    UserOutlined,
    CalendarOutlined,
    EnvironmentOutlined,
    HistoryOutlined,
    BulbOutlined,
    RiseOutlined,
    CrownOutlined,
    FireOutlined,
    ThunderboltOutlined,
    HeartOutlined,
    RocketOutlined,
    ExperimentOutlined,
    CompassOutlined
} from '@ant-design/icons';
import "aos/dist/aos.css";
import './index.scss';

const { Title, Paragraph, Text } = Typography;

const Solutions = () => {
    useEffect(() => {
        // Initialize AOS
        import('aos').then((AOS) => {
            AOS.default.init({
                duration: 1000,
                once: true,
                offset: 100
            });
        });
    }, []);

    // Function to get perspective-specific images (currently unused but kept for future use)
    // const getPerspectiveImage = (perspective) => {
    //     const imageMap = {
    //         "Góc độ Giai cấp": "https://images.unsplash.com/photo-1521791136064-7986c2920216?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    //         "Góc độ Dân tộc": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    //         "Góc độ Nhân loại": "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    //     };
    //     return imageMap[perspective] || "https://images.unsplash.com/photo-1506905925346-14bda5d4c4ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80";
    // };

    // Function to get solution-specific images
    const getSolutionImage = (title) => {
        const imageMap = {
            "Chuyển đổi mô hình sản xuất": "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
            "Công bằng trong phân phối gánh nặng": "https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
            "Dân chủ hóa quá trình ra quyết định": "https://images.unsplash.com/photo-1521791136064-7986c2920216?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
            "Chấm dứt chủ nghĩa đế quốc sinh thái": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
            "Win-Win": "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
            "Xây dựng trật tự quốc tế mới": "https://liendoanluatsu.org.vn/wp-content/uploads/2022/11/6369536a94214.jpg",
            "Đoàn kết quốc tế": "https://images.unsplash.com/photo-1573164574572-cb89e39749b4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
            "Phát triển bền vững toàn cầu": "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
            "Giáo dục và nâng cao nhận thức": "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
        };
        return imageMap[title] || "https://images.unsplash.com/photo-1506905925346-14bda5d4c4ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80";
    };

    // Function to get solution-specific icons
    const getSolutionIcon = (title) => {
        const iconMap = {
            "Chuyển đổi mô hình sản xuất": <ExperimentOutlined />,
            "Công bằng trong phân phối gánh nặng": <TeamOutlined />,
            "Dân chủ hóa quá trình ra quyết định": <BulbOutlined />,
            "Chấm dứt chủ nghĩa đế quốc sinh thái": <FireOutlined />,
            "Win-Win": <GlobalOutlined />,
            "Xây dựng trật tự quốc tế mới": <CrownOutlined />,
            "Đoàn kết quốc tế": <HeartOutlined />,
            "Phát triển bền vững toàn cầu": <EnvironmentOutlined />,
            "Giáo dục và nâng cao nhận thức": <BookOutlined />
        };
        return iconMap[title] || <BulbOutlined />;
    };

    const solutionsByPerspective = [
        {
            perspective: "Góc độ Giai cấp",
            title: "Giải pháp từ góc độ giai cấp",
            description: "Cần thay đổi căn bản mô hình sản xuất và phân phối để đảm bảo công bằng trong ứng phó biến đổi khí hậu.",
            solutions: [
                {
                    title: "Chuyển đổi mô hình sản xuất",
                    description: "Từ sản xuất vì lợi nhuận sang sản xuất vì nhu cầu xã hội và bảo vệ môi trường.",
                    actions: [
                        "Quốc hữu hóa các ngành năng lượng chiến lược",
                        "Đầu tư vào công nghệ xanh",
                        "Tạo việc làm xanh cho người lao động"
                    ]
                },
                {
                    title: "Công bằng trong phân phối gánh nặng",
                    description: "Các tập đoàn lớn và người giàu phải chịu trách nhiệm chính trong việc giảm phát thải.",
                    actions: [
                        "Thuế carbon tiến bộ",
                        "Hạn chế lợi nhuận siêu ngạch",
                        "Đầu tư vào cộng đồng bị ảnh hưởng"
                    ]
                },
                {
                    title: "Dân chủ hóa quá trình ra quyết định",
                    description: "Người dân phải có tiếng nói trong các chính sách môi trường.",
                    actions: [
                        "Tham vấn cộng đồng trong các dự án môi trường",
                        "Tăng cường minh bạch thông tin",
                        "Bảo vệ quyền của người lao động"
                    ]
                }
            ],
            icon: <TeamOutlined />
        },
        {
            perspective: "Góc độ Dân tộc",
            title: "Giải pháp từ góc độ dân tộc",
            description: "Cần xây dựng quan hệ quốc tế công bằng và đoàn kết trong ứng phó biến đổi khí hậu.",
            solutions: [
                {
                    title: "Chấm dứt chủ nghĩa đế quốc sinh thái",
                    description: "Các nước phát triển phải chấm dứt việc khai thác tài nguyên và chuyển gánh nặng môi trường.",
                    actions: [
                        "Bồi thường cho các nước bị ảnh hưởng",
                        "Chuyển giao công nghệ xanh miễn phí",
                        "Hủy bỏ các hiệp định bất công"
                    ]
                },
                {
                    title: "Win-Win",
                    description: "Xây dựng mối quan hệ hợp tác cùng có lợi giữa các quốc gia trong ứng phó biến đổi khí hậu.",
                    actions: [
                        "Hợp tác kỹ thuật và tài chính",
                        "Chia sẻ kinh nghiệm ứng phó",
                        "Đoàn kết trong đàm phán quốc tế"
                    ]
                },
                {
                    title: "Xây dựng trật tự quốc tế mới",
                    description: "Cần xây dựng trật tự quốc tế công bằng, dân chủ trong vấn đề môi trường.",
                    actions: [
                        "Cải cách Liên Hợp Quốc",
                        "Tăng cường vai trò của các nước đang phát triển",
                        "Xây dựng cơ chế giám sát quốc tế"
                    ]
                }
            ],
            icon: <GlobalOutlined />
        },
        {
            perspective: "Góc độ Nhân loại",
            title: "Giải pháp từ góc độ nhân loại",
            description: "Cần đoàn kết toàn nhân loại để giải quyết vấn đề biến đổi khí hậu.",
            solutions: [
                {
                    title: "Đoàn kết quốc tế",
                    description: "Tất cả các quốc gia phải đoàn kết trong cuộc chiến chống biến đổi khí hậu.",
                    actions: [
                        "Thực hiện nghiêm túc Thỏa thuận Paris",
                        "Tăng cường hợp tác khoa học",
                        "Chia sẻ công nghệ và tài chính"
                    ]
                },
                {
                    title: "Phát triển bền vững toàn cầu",
                    description: "Cần mô hình phát triển mới, bền vững cho toàn nhân loại.",
                    actions: [
                        "Chuyển sang năng lượng tái tạo",
                        "Bảo vệ đa dạng sinh học",
                        "Xây dựng nền kinh tế tuần hoàn"
                    ]
                },
                {
                    title: "Giáo dục và nâng cao nhận thức",
                    description: "Cần nâng cao nhận thức của toàn nhân loại về tầm quan trọng của bảo vệ môi trường.",
                    actions: [
                        "Đưa giáo dục môi trường vào chương trình học",
                        "Tuyên truyền rộng rãi",
                        "Xây dựng văn hóa bảo vệ môi trường"
                    ]
                }
            ],
            icon: <CrownOutlined />
        }
    ];

    // const implementationSteps = [
    //     {
    //         step: "Bước 1",
    //         title: "Nâng cao nhận thức",
    //         description: "Tuyên truyền, giáo dục để nâng cao nhận thức của toàn xã hội về tầm quan trọng của bảo vệ môi trường.",
    //         timeline: "0-6 tháng"
    //     },
    //     {
    //         step: "Bước 2",
    //         title: "Xây dựng chính sách",
    //         description: "Xây dựng và ban hành các chính sách, pháp luật về bảo vệ môi trường và ứng phó biến đổi khí hậu.",
    //         timeline: "6-12 tháng"
    //     },
    //     {
    //         step: "Bước 3",
    //         title: "Triển khai thực hiện",
    //         description: "Triển khai các giải pháp cụ thể, từ chuyển đổi năng lượng đến thay đổi mô hình sản xuất.",
    //         timeline: "1-3 năm"
    //     },
    //     {
    //         step: "Bước 4",
    //         title: "Giám sát và đánh giá",
    //         description: "Thiết lập hệ thống giám sát, đánh giá hiệu quả và điều chỉnh các giải pháp khi cần thiết.",
    //         timeline: "Liên tục"
    //     }
    // ];

    return (
        <div className="solutions-page">
            {/* Hero Section */}
            <div className="hero-section">
                <div className="hero-background">
                    <div className="hero-image">
                        <img
                            src="https://images.unsplash.com/photo-1506905925346-14bda5d4c4ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
                            alt="Solutions Background"
                        />
                        <div className="hero-overlay"></div>
                    </div>
                    <div className="floating-elements">
                        <div className="floating-icon floating-1">
                            <TeamOutlined />
                        </div>
                        <div className="floating-icon floating-2">
                            <GlobalOutlined />
                        </div>
                        <div className="floating-icon floating-3">
                            <CrownOutlined />
                        </div>
                        <div className="floating-icon floating-4">
                            <RocketOutlined />
                        </div>
                    </div>
                </div>
                <div className="hero-content" data-aos="fade-up">
                    <Title level={1} className="hero-title">
                        Giải pháp Từng Góc Độ
                    </Title>
                    <Paragraph className="hero-description">
                        Dựa trên triết học Mác-Lênin, chúng ta cần có giải pháp toàn diện từ ba góc độ:
                        giai cấp, dân tộc và nhân loại để giải quyết vấn đề biến đổi khí hậu một cách căn bản.
                    </Paragraph>
                </div>
            </div>

            {/* Solutions by Perspective Section */}
            <div className="solutions-section">
                <Title level={2} className="section-title">Giải pháp theo từng góc độ</Title>
                <Paragraph className="section-intro">
                    Mỗi góc độ đòi hỏi những giải pháp cụ thể, nhưng tất cả đều phải hướng tới mục tiêu chung
                    là bảo vệ môi trường và đảm bảo công bằng xã hội.
                </Paragraph>

                {solutionsByPerspective.map((perspective, index) => (
                    <div key={index} className="perspective-section" data-aos="fade-up" data-aos-delay={index * 200}>


                        <div className="perspective-header">
                            <div className="perspective-icon">
                                {perspective.icon}
                            </div>
                            <div className="perspective-info">
                                <Text className="perspective-label">{perspective.perspective}</Text>
                                <Title level={2}>{perspective.title}</Title>
                                <Paragraph className="perspective-description">
                                    {perspective.description}
                                </Paragraph>
                            </div>
                        </div>

                        <Row gutter={[24, 24]}>
                            {perspective.solutions.map((solution, solIndex) => (
                                <Col xs={24} md={8} key={solIndex} data-aos="zoom-in" data-aos-delay={solIndex * 100}>
                                    <Card className="solution-card" hoverable>
                                        <div className="solution-image">
                                            <img
                                                src={getSolutionImage(solution.title)}
                                                alt={`${solution.title} Solution`}
                                            />
                                            <div className="solution-overlay">
                                                <div className="solution-icon">
                                                    {getSolutionIcon(solution.title)}
                                                </div>
                                            </div>
                                        </div>

                                        <Title level={3}>{solution.title}</Title>
                                        <Paragraph>{solution.description}</Paragraph>
                                        <Divider />
                                        <div className="actions-list">
                                            <Title level={5}>Các hành động cụ thể:</Title>
                                            <ul>
                                                {solution.actions.map((action, actionIndex) => (
                                                    <li key={actionIndex}>
                                                        <Text>{action}</Text>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </Card>
                                </Col>
                            ))}
                        </Row>
                    </div>
                ))}
            </div>

            {/* Implementation Steps Section */}
            {/* <div className="implementation-section">
                <Title level={2} className="section-title">Lộ trình thực hiện</Title>
                <Paragraph className="section-intro">
                    Để thực hiện các giải pháp một cách hiệu quả, cần có lộ trình cụ thể và từng bước.
                </Paragraph>

                <Timeline
                    items={implementationSteps.map(step => ({
                        children: (
                            <Card className="step-card">
                                <div className="step-header">
                                    <Text className="step-number">{step.step}</Text>
                                    <Text className="step-timeline">{step.timeline}</Text>
                                </div>
                                <Title level={3}>{step.title}</Title>
                                <Paragraph>{step.description}</Paragraph>
                            </Card>
                        )
                    }))}
                />
            </div> */}

            {/* Call to Action Section */}
            {/* <div className="cta-section">
                <Card className="cta-card">
                    <Title level={2}>Hành động ngay bây giờ</Title>
                    <Paragraph>
                        Biến đổi khí hậu không thể chờ đợi. Mỗi chúng ta đều có thể đóng góp vào việc
                        giải quyết vấn đề này, từ những hành động nhỏ trong cuộc sống hàng ngày đến
                        việc tham gia các phong trào xã hội lớn.
                    </Paragraph>
                    <div className="cta-actions">
                        <button className="btn-primary">Tham gia ngay</button>
                        <button className="btn-secondary">Tìm hiểu thêm</button>
                    </div>
                </Card>
            </div> */}
        </div>
    );
};

export default Solutions;

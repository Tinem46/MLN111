import React from 'react';
import { Card, Row, Col, Typography, Timeline, Avatar, Statistic, Divider } from 'antd';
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
    CrownOutlined
} from '@ant-design/icons';
import './index.scss';

const { Title, Paragraph, Text } = Typography;

const About = () => {
    const philosophyHistory = [
        {
            period: "Thế kỷ XIX",
            title: "Phân tích của Marx về khai thác tài nguyên",
            description: "Marx trong 'Tư bản' phân tích cách chủ nghĩa tư bản khai thác tài nguyên thiên nhiên và gây ô nhiễm môi trường.",
            icon: <HistoryOutlined />
        },
        {
            period: "1873-1886",
            title: "Biện chứng của tự nhiên - Engels",
            description: "Engels cảnh báo về hậu quả của việc thống trị tự nhiên và đề xuất quan điểm về sự hài hòa với môi trường.",
            icon: <CrownOutlined />
        },
        {
            period: "Thế kỷ XX",
            title: "Chủ nghĩa đế quốc và môi trường",
            description: "Lenin phân tích cách các nước đế quốc chuyển gánh nặng môi trường sang các nước thuộc địa và nghèo.",
            icon: <BulbOutlined />
        },
        {
            period: "Thế kỷ XXI",
            title: "Phong trào công lý khí hậu",
            description: "Sự ra đời của phong trào công lý khí hậu, kế thừa và phát triển tư tưởng Mác-Lênin trong thời đại biến đổi khí hậu.",
            icon: <RiseOutlined />
        },
        {
            period: "Hiện tại",
            title: "Triết học sinh thái Mác-xít",
            description: "Phát triển triết học Mác-Lênin trong bối cảnh khủng hoảng sinh thái và biến đổi khí hậu toàn cầu.",
            icon: <TrophyOutlined />
        }
    ];

    const marxLeninComponents = [
        {
            title: "Mối quan hệ con người - tự nhiên",
            description: "Phân tích từ góc độ chủ nghĩa duy vật biện chứng về sự thống nhất và đấu tranh giữa con người và môi trường.",
            features: ["Hệ thống tự nhiên-xã hội", "Mâu thuẫn sinh thái", "Biện chứng khí hậu"]
        },
        {
            title: "Bất công khí hậu",
            description: "Phân tích từ góc độ chủ nghĩa duy vật lịch sử về nguyên nhân sâu xa của sự bất công trong ứng phó biến đổi khí hậu.",
            features: ["Phát triển không đồng đều", "Mâu thuẫn giai cấp-dân tộc-nhân loại", "Chủ nghĩa đế quốc sinh thái"]
        },
        {
            title: "Kinh tế chính trị của biến đổi khí hậu",
            description: "Phân tích nguyên nhân kinh tế của biến đổi khí hậu và giải pháp từ góc độ kinh tế chính trị Mác-Lênin.",
            features: ["Tích lũy sinh thái", "Chi phí môi trường", "Kinh tế xanh"]
        },
        {
            title: "Công lý khí hậu và chủ nghĩa xã hội",
            description: "Đề xuất giải pháp cho vấn đề biến đổi khí hậu dựa trên nguyên tắc công bằng, đoàn kết và phát triển bền vững.",
            features: ["Chủ nghĩa xã hội sinh thái", "Cách mạng sinh thái", "Đoàn kết sinh thái"]
        }
    ];

    const achievements = [
        {
            year: "2020",
            title: "Thành lập ",
            description: " Triết học Mác-Lênin được thành lập với sứ mệnh phổ biến tri thức triết học"
        },
        {
            year: "2021",
            title: "Ra mắt nền tảng online",
            description: "Phát triển hệ thống học tập trực tuyến với hơn 1000 học viên đăng ký"
        },
        {
            year: "2022",
            title: "Mở rộng chương trình",
            description: "Bổ sung các khóa học chuyên sâu và hệ thống đánh giá năng lực"
        },
        {
            year: "2023",
            title: "Hợp tác quốc tế",
            description: "Ký kết hợp tác với các trường đại học và viện nghiên cứu quốc tế"
        },
        {
            year: "2024",
            title: "Cập nhật công nghệ",
            description: "Nâng cấp hệ thống với AI và công nghệ học tập hiện đại"
        }
    ];

    const teamMembers = [
        {
            name: "GS. Nguyễn Văn Minh",
            position: "Giám đốc ",
            avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
            description: "Tiến sĩ Triết học, 20 năm kinh nghiệm giảng dạy và nghiên cứu"
        },
        {
            name: "PGS. Trần Thị Lan",
            position: "Phó Giám đốc",
            avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
            description: "Chuyên gia về Chủ nghĩa duy vật biện chứng và phương pháp luận"
        },
        {
            name: "TS. Lê Văn Hùng",
            position: "Trưởng phòng Đào tạo",
            avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
            description: "Chuyên gia về Kinh tế chính trị và lịch sử tư tưởng"
        },
        {
            name: "ThS. Phạm Thị Mai",
            position: "Chuyên viên Nghiên cứu",
            avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
            description: "Nghiên cứu về Chủ nghĩa xã hội khoa học và phong trào công nhân"
        }
    ];

    return (
        <div className="about-page">
            {/* Hero Section */}
            <div className="hero-section">
                <div className="hero-content">
                    <Title level={1} className="hero-title">
                        Về Công lý khí hậu và Triết học Mác-Lênin
                    </Title>
                    <Paragraph className="hero-description">
                        Biến đổi khí hậu không chỉ là vấn đề môi trường mà còn là vấn đề của công lý xã hội.
                        Triết học Mác-Lênin cung cấp công cụ phân tích để hiểu nguyên nhân sâu xa của sự bất công
                        trong ứng phó biến đổi khí hậu và tìm giải pháp cho mối quan hệ giữa lợi ích giai cấp, dân tộc và nhân loại.
                    </Paragraph>
                </div>
            </div>

            {/* Philosophy History Section */}
            <div className="philosophy-history-section">
                <Title level={2} className="section-title">Lịch sử phát triển tư tưởng về môi trường</Title>
                <Paragraph className="section-intro">
                    Từ những phân tích đầu tiên của Marx và Engels về mối quan hệ giữa con người và tự nhiên,
                    đến những phát triển hiện đại về công lý khí hậu, tư tưởng về môi trường đã trải qua quá trình
                    phát triển lâu dài và phức tạp, phản ánh những thách thức của thời đại.
                </Paragraph>

                <Row gutter={[24, 24]}>
                    {philosophyHistory.map((period, index) => (
                        <Col xs={24} md={12} lg={8} key={index}>
                            <Card className="philosophy-period-card" hoverable>
                                <div className="period-icon">
                                    {period.icon}
                                </div>
                                <div className="period-info">
                                    <Text className="period-time">{period.period}</Text>
                                    <Title level={4}>{period.title}</Title>
                                    <Paragraph>{period.description}</Paragraph>
                                </div>
                            </Card>
                        </Col>
                    ))}
                </Row>
            </div>

            {/* Marx-Lenin Philosophy Section */}
            <div className="marx-lenin-section">
                <Title level={2} className="section-title">Công lý khí hậu từ góc độ Triết học Mác-Lênin</Title>
                <Paragraph className="section-intro">
                    Triết học Mác-Lênin cung cấp công cụ phân tích mạnh mẽ để hiểu nguyên nhân sâu xa của biến đổi khí hậu
                    và sự bất công trong ứng phó khí hậu. Từ phân tích về khai thác tài nguyên của Marx đến cảnh báo về
                    hậu quả môi trường của Engels, và lý luận về chủ nghĩa đế quốc của Lenin, chúng ta có thể hiểu được
                    mối quan hệ giữa lợi ích giai cấp, dân tộc và nhân loại trong vấn đề môi trường.
                </Paragraph>

                <Row gutter={[24, 24]}>
                    {marxLeninComponents.map((component, index) => (
                        <Col xs={24} md={12} key={index}>
                            <Card className="component-card" hoverable>
                                <Title level={3}>{component.title}</Title>
                                <Paragraph>{component.description}</Paragraph>
                                <Divider />
                                <div className="features-list">
                                    <Title level={5}>Các nguyên lý cơ bản:</Title>
                                    <ul>
                                        {component.features.map((feature, idx) => (
                                            <li key={idx}>
                                                <Text>{feature}</Text>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </Card>
                        </Col>
                    ))}
                </Row>
            </div>

            {/* Significance Section */}
            <div className="significance-section">
                <Title level={2} className="section-title">Tác dụng và ý nghĩa của Triết học Mác-Lênin trong ứng phó biến đổi khí hậu</Title>
                <Row gutter={[24, 24]}>
                    <Col xs={24} md={8}>
                        <Card className="significance-card">
                            <div className="significance-icon">
                                <BulbOutlined />
                            </div>
                            <Title level={3}>Phương pháp luận phân tích môi trường</Title>
                            <Paragraph>
                                Cung cấp phương pháp luận khoa học để phân tích mối quan hệ giữa con người và tự nhiên,
                                giúp hiểu được nguyên nhân sâu xa của biến đổi khí hậu và tìm giải pháp căn bản.
                            </Paragraph>
                        </Card>
                    </Col>
                    <Col xs={24} md={8}>
                        <Card className="significance-card">
                            <div className="significance-icon">
                                <RiseOutlined />
                            </div>
                            <Title level={3}>Vũ khí tư tưởng cho công lý khí hậu</Title>
                            <Paragraph>
                                Là vũ khí tư tưởng của các cộng đồng bị ảnh hưởng bởi biến đổi khí hậu trong
                                cuộc đấu tranh cho công lý môi trường và phát triển bền vững.
                            </Paragraph>
                        </Card>
                    </Col>
                    <Col xs={24} md={8}>
                        <Card className="significance-card">
                            <div className="significance-icon">
                                <CrownOutlined />
                            </div>
                            <Title level={3}>Nền tảng lý luận cho phát triển bền vững</Title>
                            <Paragraph>
                                Làm nền tảng lý luận cho các khoa học môi trường và phát triển bền vững,
                                định hướng cho sự chuyển đổi sang mô hình phát triển mới.
                            </Paragraph>
                        </Card>
                    </Col>
                </Row>
            </div>

            {/* Mission Section */}
            <div className="mission-section">
                <Row gutter={[24, 24]}>
                    <Col xs={24} md={12}>
                        <Card className="mission-card">
                            <Title level={2}>Sứ mệnh</Title>
                            <Paragraph>
                                Nghiên cứu, giảng dạy và phổ biến tri thức về công lý khí hậu từ góc độ triết học Mác-Lênin
                                một cách khoa học và dễ hiểu. Góp phần nâng cao nhận thức về nguyên nhân sâu xa của biến đổi khí hậu
                                và tìm giải pháp cho sự bất công trong ứng phó khí hậu.
                            </Paragraph>
                        </Card>
                    </Col>
                    <Col xs={24} md={12}>
                        <Card className="vision-card">
                            <Title level={2}>Tầm nhìn</Title>
                            <Paragraph>
                                Trở thành trung tâm nghiên cứu và đào tạo về công lý khí hậu từ góc độ triết học Mác-Lênin
                                hàng đầu Việt Nam, có uy tín trong khu vực và quốc tế. Đóng góp tích cực vào việc giải quyết
                                vấn đề biến đổi khí hậu và xây dựng một thế giới công bằng, bền vững.
                            </Paragraph>
                        </Card>
                    </Col>
                </Row>
            </div>

            {/* Statistics Section */}
            <div className="stats-section">
                <Title level={2} className="section-title">Thành tựu của chúng tôi</Title>
                <Row gutter={[24, 24]}>
                    <Col xs={12} sm={6}>
                        <Card className="stat-card">
                            <Statistic
                                title="Học viên"
                                value={5000}
                                suffix="+"
                                prefix={<UserOutlined />}
                                valueStyle={{ color: '#1976d2' }}
                            />
                        </Card>
                    </Col>
                    <Col xs={12} sm={6}>
                        <Card className="stat-card">
                            <Statistic
                                title="Khóa học"
                                value={50}
                                suffix="+"
                                prefix={<BookOutlined />}
                                valueStyle={{ color: '#4caf50' }}
                            />
                        </Card>
                    </Col>
                    <Col xs={12} sm={6}>
                        <Card className="stat-card">
                            <Statistic
                                title="Tài liệu"
                                value={200}
                                suffix="+"
                                prefix={<TrophyOutlined />}
                                valueStyle={{ color: '#ff5722' }}
                            />
                        </Card>
                    </Col>
                    <Col xs={12} sm={6}>
                        <Card className="stat-card">
                            <Statistic
                                title="Năm kinh nghiệm"
                                value={5}
                                suffix="+"
                                prefix={<CalendarOutlined />}
                                valueStyle={{ color: '#9c27b0' }}
                            />
                        </Card>
                    </Col>
                </Row>
            </div>

            {/* Timeline Section */}
            <div className="timeline-section">
                <Title level={2} className="section-title">Hành trình phát triển</Title>
                <Timeline
                    items={achievements.map(achievement => ({
                        children: (
                            <Card className="timeline-card">
                                <div className="timeline-year">{achievement.year}</div>
                                <Title level={4}>{achievement.title}</Title>
                                <Paragraph>{achievement.description}</Paragraph>
                            </Card>
                        )
                    }))}
                />
            </div>

            {/* Team Section */}
            <div className="team-section">
                <Title level={2} className="section-title">Đội ngũ của chúng tôi</Title>
                <Row gutter={[24, 24]}>
                    {teamMembers.map((member, index) => (
                        <Col xs={24} sm={12} lg={6} key={index}>
                            <Card className="team-card" hoverable>
                                <div className="team-avatar">
                                    <Avatar size={80} src={member.avatar} icon={<UserOutlined />} />
                                </div>
                                <div className="team-info">
                                    <Title level={4}>{member.name}</Title>
                                    <Text type="secondary" className="team-position">{member.position}</Text>
                                    <Paragraph className="team-description">{member.description}</Paragraph>
                                </div>
                            </Card>
                        </Col>
                    ))}
                </Row>
            </div>

            {/* Contact Info */}
            <div className="contact-section">
                <Card className="contact-card">
                    <Row gutter={[24, 24]}>
                        <Col xs={24} md={12}>
                            <Title level={3}>Thông tin liên hệ</Title>
                            <div className="contact-info">
                                <div className="contact-item">
                                    <EnvironmentOutlined />
                                    <Text>123 Đường Triết học, Quận 1, TP.HCM</Text>
                                </div>
                                <div className="contact-item">
                                    <GlobalOutlined />
                                    <Text>www.marx-lenin-philosophy.edu.vn</Text>
                                </div>
                                <div className="contact-item">
                                    <UserOutlined />
                                    <Text>info@marx-lenin-philosophy.edu.vn</Text>
                                </div>
                            </div>
                        </Col>
                        <Col xs={24} md={12}>
                            <Title level={3}>Giờ làm việc</Title>
                            <div className="working-hours">
                                <div className="hours-item">
                                    <Text strong>Thứ 2 - Thứ 6:</Text>
                                    <Text>8:00 - 17:00</Text>
                                </div>
                                <div className="hours-item">
                                    <Text strong>Thứ 7:</Text>
                                    <Text>8:00 - 12:00</Text>
                                </div>
                                <div className="hours-item">
                                    <Text strong>Chủ nhật:</Text>
                                    <Text>Nghỉ</Text>
                                </div>
                            </div>
                        </Col>
                    </Row>
                </Card>
            </div>
        </div>
    );
};

export default About;

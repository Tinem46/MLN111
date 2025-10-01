import React, { useState } from 'react';
import { Card, Row, Col, Typography, Divider, Button, Tag, Alert, Collapse } from 'antd';
import { BookOutlined, PlayCircleOutlined, FileTextOutlined, QuestionCircleOutlined, GlobalOutlined, TeamOutlined, EnvironmentOutlined, CheckCircleOutlined } from '@ant-design/icons';
import './index.scss';

const { Title, Paragraph, Text } = Typography;
const { Panel } = Collapse;

const DialecticalMaterialism = () => {
    const [activeAnalysis, setActiveAnalysis] = useState('foundation');
    const materials = [
        {
            id: 1,
            title: "Mối quan hệ biện chứng giữa con người và tự nhiên",
            type: "document",
            pages: "45 trang",
            description: "Phân tích từ tác phẩm 'Biện chứng của tự nhiên' - Engels về sự thống nhất và đấu tranh giữa con người và môi trường"
        },
        {
            id: 2,
            title: "Quy luật thống nhất và đấu tranh trong hệ thống khí hậu",
            type: "document",
            pages: "38 trang",
            description: "Áp dụng quy luật biện chứng để phân tích sự cân bằng và mất cân bằng trong hệ thống khí hậu toàn cầu"
        },
        {
            id: 3,
            title: "Chuyển hóa từ lượng thành chất trong biến đổi khí hậu",
            type: "document",
            pages: "32 trang",
            description: "Phân tích quá trình tích lũy khí thải CO2 dẫn đến sự thay đổi chất lượng của hệ thống khí hậu"
        },
        {
            id: 4,
            title: "Phủ định của phủ định trong phát triển bền vững",
            type: "document",
            pages: "28 trang",
            description: "Nghiên cứu về con đường phát triển từ khai thác vô hạn đến phát triển bền vững"
        },
        {
            id: 5,
            title: "Vật chất và ý thức trong nhận thức về biến đổi khí hậu",
            type: "document",
            pages: "42 trang",
            description: "Phân tích vai trò của ý thức xã hội trong việc nhận thức và ứng phó với biến đổi khí hậu"
        },
        {
            id: 6,
            title: "Mâu thuẫn giai cấp trong vấn đề môi trường",
            type: "document",
            pages: "35 trang",
            description: "Phân tích mâu thuẫn giữa lợi ích của các giai cấp trong việc khai thác và bảo vệ môi trường"
        }
    ];

    const concepts = [
        { name: "Hệ thống tự nhiên-xã hội", color: "blue", definition: "Một hệ thống thống nhất bao gồm tự nhiên và xã hội, trong đó con người và môi trường tương tác biện chứng với nhau" },
        { name: "Mâu thuẫn sinh thái", color: "green", definition: "Sự thống nhất và đấu tranh giữa nhu cầu phát triển của con người và khả năng tái tạo của tự nhiên" },
        { name: "Biện chứng khí hậu", color: "red", definition: "Phương pháp phân tích sự vận động và phát triển của hệ thống khí hậu trong mối liên hệ với hoạt động của con người" },
        { name: "Công lý môi trường", color: "orange", definition: "Nguyên tắc phân phối công bằng các lợi ích và gánh nặng môi trường giữa các giai cấp, dân tộc và thế hệ" },
        { name: "Phát triển bền vững", color: "purple", definition: "Mô hình phát triển đáp ứng nhu cầu hiện tại mà không làm tổn hại đến khả năng đáp ứng nhu cầu của thế hệ tương lai" },
        { name: "Ý thức sinh thái", color: "cyan", definition: "Nhận thức về mối quan hệ giữa con người và tự nhiên, về trách nhiệm bảo vệ môi trường cho các thế hệ tương lai" }
    ];

    const analysisSections = [
        {
            id: 'foundation',
            title: 'Nền tảng lý thuyết',
            icon: <GlobalOutlined />,
            color: '#1976d2',
            content: [
                {
                    title: "Biến đổi khí hậu & Quan hệ lợi ích ở các cấp",
                    subtitle: "Khung Triết học Mác–Lênin (Chương 3)",
                    icon: <GlobalOutlined />,
                    content: {
                        opening: "Khí quyển không có biên giới. Một tấn CO₂ thải ở đâu cũng góp phần làm ấm lên ở khắp nơi.",
                        main: "Hôm nay, ta dùng khung Triết học Mác–Lênin (mục 3.2–3.2.3) để lý giải mối quan hệ lợi ích giai cấp – dân tộc – nhân loại, và vì sao biến đổi khí hậu không thể giải quyết trong phạm vi một quốc gia.",
                        conclusion: "Muốn giải bài toán khí hậu, cần điều hoà lợi ích giữa các cấp, đặt trong chuẩn mực Công lý khí hậu và Đạo đức quốc tế."
                    },
                    keyPoints: [
                        "Khung Triết học Mác–Lênin (Chương 3)",
                        "Khí hậu = hàng hoá công toàn cầu",
                        "Công lý khí hậu & Đạo đức quốc tế"
                    ]
                },
                {
                    title: "Quan hệ lợi ích ở các cấp",
                    subtitle: "Cá nhân → Giai cấp → Dân tộc → Nhân loại",
                    icon: <TeamOutlined />,
                    content: {
                        main: "Sách chỉ ra: giai cấp và dân tộc là hai phạm trù khác nhau, nhưng đan cài trong lịch sử cụ thể.",
                        explanation: "Giai cấp tiến bộ (đại diện cho phương thức sản xuất tiến bộ) thường dẫn dắt dân tộc. Khi giai cấp thống trị lạc hậu, lợi ích của nó có thể xung đột lợi ích dân tộc.",
                        conclusion: "Ở cấp cao nhất là nhân loại: lợi ích chung của loài người định hướng các cấp dưới."
                    },
                    keyPoints: [
                        "Quan hệ biện chứng: thống nhất – mâu thuẫn",
                        "Giai cấp đại diện cho phương thức sản xuất tiến bộ có vai trò lãnh đạo dân tộc",
                        "Lợi ích nhân loại định hướng các cấp dưới"
                    ]
                },
                {
                    title: "Khí hậu = hàng hoá công toàn cầu",
                    subtitle: "Không loại trừ – Không cạnh tranh",
                    icon: <EnvironmentOutlined />,
                    content: {
                        main: "Khí quyển là điển hình của hàng hoá công: không thể chặn ai thở, và người này dùng không làm người khác dùng kém đi.",
                        explanation: "Phát thải tại một nơi gây hậu quả nơi khác (ngoại ứng xuyên biên). Nếu không có cơ chế chung, nhiều chủ thể có xu hướng 'đi xe miễn phí'.",
                        conclusion: "Cần phối hợp vượt biên giới – nếu không, nỗ lực đơn lẻ bị triệt tiêu."
                    },
                    keyPoints: [
                        "Không loại trừ – Không cạnh tranh",
                        "Ngoại ứng xuyên biên giới; 'đi xe miễn phí'",
                        "Thiếu phối hợp → hiệu quả thấp"
                    ]
                }
            ]
        }
    ];

    return (
        <div className="philosophy-page">
            <div className="page-header">
                <Title level={1} className="page-title">
                    Chủ nghĩa duy vật biện chứng và mối quan hệ con người - tự nhiên
                </Title>
                <Paragraph className="page-description">
                    Chủ nghĩa duy vật biện chứng cung cấp phương pháp luận để phân tích mối quan hệ giữa con người và tự nhiên
                    trong bối cảnh biến đổi khí hậu. Nó giúp chúng ta hiểu được sự thống nhất và đấu tranh giữa các mặt đối lập
                    trong hệ thống tự nhiên-xã hội, từ đó tìm ra giải pháp cho vấn đề công lý khí hậu.
                </Paragraph>
            </div>

            <Row gutter={[24, 24]}>
                <Col xs={24} lg={16}>
                    <Card title="Nội dung học tập" className="content-card">
                        <div className="materials-list">
                            {materials.map((material) => (
                                <Card
                                    key={material.id}
                                    size="small"
                                    className="material-item"
                                    actions={[
                                        <Button icon={<QuestionCircleOutlined />}>
                                            Bài tập
                                        </Button>
                                    ]}
                                >
                                    <div className="material-header">
                                        <Title level={4}>{material.title}</Title>
                                        <Tag color={material.type === 'video' ? 'blue' : 'green'}>
                                            {material.type === 'video' ? `Video ${material.duration}` : `Tài liệu ${material.pages}`}
                                        </Tag>
                                    </div>
                                    <Paragraph>{material.description}</Paragraph>
                                </Card>
                            ))}
                        </div>
                    </Card>
                </Col>

                <Col xs={24} lg={8}>
                    <Card title="Khái niệm chính" className="concepts-card">
                        <div className="concepts-list">
                            {concepts.map((concept) => (
                                <div key={concept.name} className="concept-item">
                                    <Tag color={concept.color} className="concept-tag">
                                        {concept.name}
                                    </Tag>
                                    <Paragraph className="concept-definition">
                                        {concept.definition}
                                    </Paragraph>
                                </div>
                            ))}
                        </div>
                    </Card>

                    <Card title="Tiến độ học tập" className="progress-card">
                        <div className="progress-stats">
                            <div className="stat-item">
                                <Text strong>Đã hoàn thành:</Text>
                                <Text>2/4 bài học</Text>
                            </div>
                            <div className="stat-item">
                                <Text strong>Thời gian học:</Text>
                                <Text>1 giờ 23 phút</Text>
                            </div>
                            <div className="stat-item">
                                <Text strong>Điểm trung bình:</Text>
                                <Text>8.5/10</Text>
                            </div>
                        </div>
                        <Button type="primary" block className="continue-btn">
                            Tiếp tục học tập
                        </Button>
                    </Card>
                </Col>
            </Row>

            {/* Phân tích chuyên sâu */}
            <Row gutter={[24, 24]} style={{ marginTop: 40 }}>
                <Col xs={24}>
                    <Card title="Phân tích chuyên sâu" className="analysis-card">
                        <Collapse
                            activeKey={activeAnalysis}
                            onChange={setActiveAnalysis}
                            className="analysis-collapse"
                        >
                            {analysisSections.map((section) => (
                                <Panel
                                    header={
                                        <div className="analysis-header">
                                            <div className="analysis-icon" style={{ color: section.color }}>
                                                {section.icon}
                                            </div>
                                            <div className="analysis-title">{section.title}</div>
                                        </div>
                                    }
                                    key={section.id}
                                >
                                    <div className="analysis-content">
                                        {section.content.map((item, index) => (
                                            <Card key={index} className="analysis-item" style={{ borderLeft: `4px solid ${section.color}`, marginBottom: 20 }}>
                                                <div className="item-header">
                                                    <div className="item-icon" style={{ color: section.color }}>
                                                        {item.icon}
                                                    </div>
                                                    <div className="item-title-section">
                                                        <Title level={4} className="item-title">
                                                            {item.title}
                                                        </Title>
                                                        <Text className="item-subtitle">
                                                            {item.subtitle}
                                                        </Text>
                                                    </div>
                                                </div>

                                                <div className="item-content">
                                                    {item.content.opening && (
                                                        <Alert
                                                            message={item.content.opening}
                                                            type="info"
                                                            showIcon
                                                            className="opening-alert"
                                                            style={{ marginBottom: 15 }}
                                                        />
                                                    )}

                                                    <div className="main-content">
                                                        <Paragraph className="main-text">
                                                            {item.content.main}
                                                        </Paragraph>

                                                        {item.content.explanation && (
                                                            <Paragraph className="explanation-text">
                                                                {item.content.explanation}
                                                            </Paragraph>
                                                        )}

                                                        <Paragraph className="conclusion-text">
                                                            <Text strong>{item.content.conclusion}</Text>
                                                        </Paragraph>
                                                    </div>

                                                    <div className="key-points">
                                                        <Title level={5}>Điểm chính:</Title>
                                                        <Row gutter={[8, 8]}>
                                                            {item.keyPoints.map((point, pointIndex) => (
                                                                <Col xs={24} sm={12} md={8} key={pointIndex}>
                                                                    <Tag color="blue" className="key-point-tag">
                                                                        <CheckCircleOutlined /> {point}
                                                                    </Tag>
                                                                </Col>
                                                            ))}
                                                        </Row>
                                                    </div>
                                                </div>
                                            </Card>
                                        ))}
                                    </div>
                                </Panel>
                            ))}
                        </Collapse>
                    </Card>
                </Col>
            </Row>
        </div>
    );
};

export default DialecticalMaterialism;

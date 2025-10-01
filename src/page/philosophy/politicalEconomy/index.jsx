import React, { useState } from 'react';
import { Card, Row, Col, Typography, Divider, Button, Tag, Alert, Collapse } from 'antd';
import { BookOutlined, FileTextOutlined, QuestionCircleOutlined, SafetyOutlined, CheckCircleOutlined } from '@ant-design/icons';
import './index.scss';

const { Title, Paragraph, Text } = Typography;
const { Panel } = Collapse;

const PoliticalEconomy = () => {
    const [activeAnalysis, setActiveAnalysis] = useState('national-analysis');

    const materials = [
        {
            id: 12,
            title: "Tích lũy tư bản và khai thác tài nguyên",
            type: "document",
            pages: "65 trang",
            description: "Phân tích từ 'Tư bản' về cách chủ nghĩa tư bản khai thác tài nguyên thiên nhiên để tích lũy tư bản"
        },
        {
            id: 13,
            title: "Giá trị thặng dư và ô nhiễm môi trường",
            type: "document",
            pages: "52 trang",
            description: "Nghiên cứu về cách việc tạo ra giá trị thặng dư dẫn đến ô nhiễm môi trường và biến đổi khí hậu"
        },
        {
            id: 14,
            title: "Khủng hoảng sinh thái và khủng hoảng kinh tế",
            type: "document",
            pages: "48 trang",
            description: "Phân tích mối quan hệ giữa khủng hoảng sinh thái và khủng hoảng kinh tế trong chủ nghĩa tư bản"
        },
        {
            id: 15,
            title: "Chủ nghĩa đế quốc và bất công môi trường",
            type: "document",
            pages: "58 trang",
            description: "Phân tích từ tác phẩm 'Chủ nghĩa đế quốc' của Lenin về cách các nước đế quốc gây ô nhiễm ở thuộc địa"
        },
        {
            id: 16,
            title: "Kinh tế xanh và phát triển bền vững",
            type: "document",
            pages: "45 trang",
            description: "Nghiên cứu về mô hình kinh tế xanh và phát triển bền vững thay thế cho chủ nghĩa tư bản"
        }
    ];

    const concepts = [
        { name: "Tích lũy sinh thái", color: "blue", definition: "Quá trình tích lũy các tác động tiêu cực đến môi trường trong quá trình tích lũy tư bản" },
        { name: "Chi phí môi trường", color: "green", definition: "Chi phí thực tế của việc khai thác tài nguyên và gây ô nhiễm môi trường, thường bị chủ nghĩa tư bản bỏ qua" },
        { name: "Ngoại ứng tiêu cực", color: "red", definition: "Tác động tiêu cực của hoạt động sản xuất đến môi trường và xã hội mà không được tính vào giá thành sản phẩm" },
        { name: "Khủng hoảng sinh thái", color: "orange", definition: "Sự gián đoạn trong hệ thống sinh thái do hoạt động kinh tế của con người gây ra" },
        { name: "Kinh tế xanh", color: "purple", definition: "Mô hình kinh tế tập trung vào phát triển bền vững và bảo vệ môi trường" },
        { name: "Công lý môi trường", color: "cyan", definition: "Nguyên tắc phân phối công bằng các lợi ích và gánh nặng môi trường giữa các giai cấp và dân tộc" }
    ];

    const analysisSections = [
        {
            id: 'national-analysis',
            title: 'Phân tích dân tộc',
            icon: <SafetyOutlined />,
            color: '#4caf50',
            content: [
                {
                    title: "Góc độ dân tộc",
                    subtitle: "Phát thải lịch sử không đều",
                    icon: <SafetyOutlined />,
                    content: {
                        main: "Các nước công nghiệp hoá có phát thải tích luỹ lớn; nhiều nước nghèo phát thải thấp nhưng dễ tổn thương.",
                        explanation: "Năng lực tiếp cận công nghệ – tài chính không ngang nhau, nên yêu cầu, tốc độ và hình thức giảm phát thải cũng cần linh hoạt.",
                        conclusion: "An ninh năng lượng cần được hiểu theo hướng bền vững: đa dạng hoá nguồn, nâng cao hiệu quả, phát triển tái tạo và hạ tầng chống chịu."
                    },
                    keyPoints: [
                        "Phát thải lịch sử không đều",
                        "Năng lực công nghệ – tài chính chênh lệch",
                        "Tái định nghĩa an ninh năng lượng (đa dạng, hiệu quả, tái tạo)"
                    ]
                }
            ]
        }
    ];

    return (
        <div className="philosophy-page">
            <div className="page-header">
                <Title level={1} className="page-title">
                    Kinh tế chính trị của biến đổi khí hậu
                </Title>
                <Paragraph className="page-description">
                    Kinh tế chính trị Mác-Lênin cung cấp công cụ phân tích để hiểu nguyên nhân kinh tế của biến đổi khí hậu.
                    Nó giải thích tại sao chủ nghĩa tư bản với động cơ lợi nhuận tối đa đã dẫn đến khai thác tài nguyên vô hạn
                    và gây ra cuộc khủng hoảng sinh thái toàn cầu.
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
                                        <Tag color="green">
                                            Tài liệu {material.pages}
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
                                <Text>0/5 bài học</Text>
                            </div>
                            <div className="stat-item">
                                <Text strong>Thời gian học:</Text>
                                <Text>0 phút</Text>
                            </div>
                            <div className="stat-item">
                                <Text strong>Điểm trung bình:</Text>
                                <Text>Chưa có</Text>
                            </div>
                        </div>
                        <Button type="primary" block className="continue-btn">
                            Bắt đầu học tập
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

export default PoliticalEconomy;

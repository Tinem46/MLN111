import React, { useState } from 'react';
import { Card, Row, Col, Typography, Divider, Button, Tag, Alert, Collapse } from 'antd';
import { BookOutlined, FileTextOutlined, QuestionCircleOutlined, TeamOutlined, BulbOutlined, CheckCircleOutlined } from '@ant-design/icons';
import './index.scss';

const { Title, Paragraph, Text } = Typography;
const { Panel } = Collapse;

const HistoricalMaterialism = () => {
    const [activeAnalysis, setActiveAnalysis] = useState('class-analysis');

    const materials = [
        {
            id: 7,
            title: "Lịch sử phát triển và khai thác tài nguyên",
            type: "document",
            pages: "55 trang",
            description: "Phân tích từ 'Tư bản' về cách các hình thái kinh tế-xã hội khác nhau khai thác tài nguyên thiên nhiên"
        },
        {
            id: 8,
            title: "Mâu thuẫn giai cấp trong vấn đề môi trường",
            type: "document",
            pages: "48 trang",
            description: "Phân tích mâu thuẫn giữa giai cấp tư sản và giai cấp công nhân trong việc khai thác và bảo vệ môi trường"
        },
        {
            id: 9,
            title: "Chủ nghĩa đế quốc và bất công môi trường",
            type: "document",
            pages: "62 trang",
            description: "Phân tích từ tác phẩm 'Chủ nghĩa đế quốc' của Lenin về cách các nước đế quốc gây ô nhiễm ở thuộc địa"
        },
        {
            id: 10,
            title: "Phát triển không đồng đều và biến đổi khí hậu",
            type: "document",
            pages: "45 trang",
            description: "Nghiên cứu về sự phát triển không đồng đều giữa các quốc gia và tác động đến môi trường toàn cầu"
        },
        {
            id: 11,
            title: "Cách mạng xã hội và phát triển bền vững",
            type: "document",
            pages: "38 trang",
            description: "Phân tích về con đường cách mạng để chuyển đổi sang mô hình phát triển bền vững"
        }
    ];

    const concepts = [
        { name: "Bất công khí hậu", color: "blue", definition: "Sự phân phối không công bằng các lợi ích và gánh nặng của biến đổi khí hậu giữa các giai cấp, dân tộc và thế hệ" },
        { name: "Phát triển không đồng đều", color: "green", definition: "Quy luật phát triển không đồng đều giữa các quốc gia, tạo ra sự chênh lệch về khả năng ứng phó với biến đổi khí hậu" },
        { name: "Mâu thuẫn giai cấp-dân tộc-nhân loại", color: "red", definition: "Mâu thuẫn giữa lợi ích của giai cấp thống trị, lợi ích dân tộc và lợi ích chung của nhân loại trong vấn đề môi trường" },
        { name: "Chủ nghĩa đế quốc sinh thái", color: "orange", definition: "Hình thức mới của chủ nghĩa đế quốc, trong đó các nước giàu chuyển gánh nặng môi trường sang các nước nghèo" },
        { name: "Công lý khí hậu", color: "purple", definition: "Nguyên tắc công bằng trong việc phân chia trách nhiệm và hỗ trợ ứng phó với biến đổi khí hậu" },
        { name: "Đoàn kết quốc tế", color: "cyan", definition: "Nguyên tắc đoàn kết giữa các quốc gia để giải quyết vấn đề biến đổi khí hậu toàn cầu" }
    ];

    const analysisSections = [
        {
            id: 'class-analysis',
            title: 'Phân tích giai cấp',
            icon: <TeamOutlined />,
            color: '#42a5f5',
            content: [
                {
                    title: "Góc độ giai cấp",
                    subtitle: "Nhóm lợi ích hoá thạch vs lợi ích xã hội dài hạn",
                    icon: <TeamOutlined />,
                    content: {
                        main: "Một số nhóm lợi ích theo đuổi lợi nhuận ngắn hạn từ nhiên liệu hoá thạch, đẩy chi phí môi trường – y tế cho xã hội.",
                        explanation: "Người lao động thu nhập thấp, khu vực phi chính thức là nhóm chịu rủi ro lớn nhất khi thiên tai – khí hậu cực đoan xảy ra.",
                        conclusion: "Giải pháp: thiết kế chuyển đổi công bằng – đào tạo lại, hỗ trợ thu nhập, bảo hiểm rủi ro – để không ai bị bỏ lại phía sau."
                    },
                    keyPoints: [
                        "Nhóm lợi ích hoá thạch vs lợi ích xã hội dài hạn",
                        "Nhóm dễ tổn thương chịu thiệt nặng",
                        "Chuyển đổi công bằng (Just Transition)"
                    ]
                },
                {
                    title: "Vì sao không thể giải quyết trong phạm vi quốc gia?",
                    subtitle: "CO₂ tồn lưu dài & khuếch tán toàn cầu",
                    icon: <BulbOutlined />,
                    content: {
                        main: "CO₂ tồn tại hàng thập kỷ – thế kỷ và lan truyền toàn cầu; do đó hành động đơn phương chỉ giải được một phần nhỏ.",
                        explanation: "Nếu một nước siết mạnh, doanh nghiệp có thể chuyển sang nước nới lỏng (rò rỉ carbon), khiến tổng phát thải không giảm.",
                        conclusion: "Áp lực cạnh tranh (giá/việc làm) tạo 'lưỡng lự tập thể'. Vì vậy, cần chuẩn MRV đồng bộ, công cụ định giá carbon tương thích, và tài chính–công nghệ chung."
                    },
                    keyPoints: [
                        "CO₂ tồn lưu dài & khuếch tán toàn cầu",
                        "Rò rỉ carbon khi chính sách lệch pha",
                        "Cạnh tranh chi phí/việc làm",
                        "Thiếu MRV – tài chính – công nghệ chung"
                    ]
                }
            ]
        }
    ];

    return (
        <div className="philosophy-page">
            <div className="page-header">
                <Title level={1} className="page-title">
                    Chủ nghĩa duy vật lịch sử và bất công khí hậu
                </Title>
                <Paragraph className="page-description">
                    Chủ nghĩa duy vật lịch sử cung cấp công cụ phân tích để hiểu nguyên nhân sâu xa của sự bất công
                    trong biến đổi khí hậu. Nó giải thích tại sao các nước phát triển gây ra ô nhiễm nhưng các nước nghèo
                    lại phải gánh chịu hậu quả, và làm rõ mối quan hệ giữa lợi ích giai cấp, dân tộc và nhân loại.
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
                                <Text>1/5 bài học</Text>
                            </div>
                            <div className="stat-item">
                                <Text strong>Thời gian học:</Text>
                                <Text>45 phút</Text>
                            </div>
                            <div className="stat-item">
                                <Text strong>Điểm trung bình:</Text>
                                <Text>8.2/10</Text>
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

export default HistoricalMaterialism;

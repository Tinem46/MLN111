import React, { useState } from 'react';
import { Card, Row, Col, Typography, Divider, Button, Tag, Alert, Collapse } from 'antd';
import { BookOutlined, FileTextOutlined, QuestionCircleOutlined, HeartOutlined, TrophyOutlined, ThunderboltOutlined, CheckCircleOutlined, InfoCircleOutlined, GlobalOutlined } from '@ant-design/icons';
import './index.scss';

const { Title, Paragraph, Text } = Typography;
const { Panel } = Collapse;

const ScientificSocialism = () => {
    const [activeAnalysis, setActiveAnalysis] = useState('humanity-analysis');

    const materials = [
        {
            id: 17,
            title: "Tuyên ngôn về công lý khí hậu",
            type: "document",
            pages: "35 trang",
            description: "Phân tích từ 'Tuyên ngôn của Đảng Cộng sản' về nguyên tắc đoàn kết quốc tế trong giải quyết vấn đề biến đổi khí hậu"
        },
        {
            id: 18,
            title: "Chủ nghĩa xã hội sinh thái",
            type: "document",
            pages: "42 trang",
            description: "Phát triển chủ nghĩa xã hội khoa học trong bối cảnh khủng hoảng sinh thái và biến đổi khí hậu"
        },
        {
            id: 19,
            title: "Nhà nước xã hội chủ nghĩa và bảo vệ môi trường",
            type: "document",
            pages: "38 trang",
            description: "Phân tích từ 'Nhà nước và cách mạng' về vai trò của nhà nước trong bảo vệ môi trường và ứng phó biến đổi khí hậu"
        },
        {
            id: 20,
            title: "Đoàn kết quốc tế trong ứng phó biến đổi khí hậu",
            type: "document",
            pages: "45 trang",
            description: "Phân tích từ 'Chủ nghĩa đế quốc' về nguyên tắc đoàn kết quốc tế để giải quyết vấn đề biến đổi khí hậu"
        },
        {
            id: 21,
            title: "Phát triển bền vững trong chủ nghĩa xã hội",
            type: "document",
            pages: "40 trang",
            description: "Nghiên cứu về mô hình phát triển bền vững trong xã hội xã hội chủ nghĩa"
        }
    ];

    const concepts = [
        { name: "Chủ nghĩa xã hội sinh thái", color: "blue", definition: "Phát triển chủ nghĩa xã hội khoa học trong bối cảnh khủng hoảng sinh thái và biến đổi khí hậu" },
        { name: "Cách mạng sinh thái", color: "green", definition: "Cuộc cách mạng nhằm chuyển đổi từ mô hình phát triển gây ô nhiễm sang phát triển bền vững" },
        { name: "Nhà nước sinh thái", color: "red", definition: "Nhà nước xã hội chủ nghĩa có trách nhiệm bảo vệ môi trường và ứng phó với biến đổi khí hậu" },
        { name: "Cộng sản sinh thái", color: "orange", definition: "Giai đoạn cao của chủ nghĩa xã hội, trong đó con người sống hài hòa với tự nhiên" },
        { name: "Đảng sinh thái", color: "purple", definition: "Tổ chức chính trị lãnh đạo cuộc đấu tranh cho công lý khí hậu và phát triển bền vững" },
        { name: "Đoàn kết sinh thái", color: "cyan", definition: "Liên minh giữa các giai cấp, dân tộc và thế hệ trong cuộc đấu tranh cho công lý khí hậu" }
    ];

    const analysisSections = [
        {
            id: 'humanity-analysis',
            title: 'Phân tích nhân loại',
            icon: <HeartOutlined />,
            color: '#ff9800',
            content: [
                {
                    title: "Góc độ nhân loại (cấp cao nhất)",
                    subtitle: "Điều kiện sinh tồn là lợi ích tối cao",
                    icon: <HeartOutlined />,
                    content: {
                        main: "Ở tầm nhân loại, mục tiêu tối cao là bảo toàn điều kiện sinh tồn của loài người.",
                        explanation: "Muốn đạt được, cần mục tiêu ràng buộc, minh bạch – và các công cụ thực thi được quốc tế ghi nhận.",
                        conclusion: "Liên minh đa chủ thể (nhà nước, doanh nghiệp, công đoàn, xã hội dân sự, khoa học) giúp chính sách đi vào đời sống."
                    },
                    keyPoints: [
                        "Điều kiện sinh tồn là lợi ích tối cao",
                        "Chuẩn mực ràng buộc toàn cầu",
                        "Liên minh đa chủ thể"
                    ]
                }
            ]
        },
        {
            id: 'justice-ethics',
            title: 'Công lý & Đạo đức',
            icon: <TrophyOutlined />,
            color: '#e91e63',
            content: [
                {
                    title: "Công lý khí hậu",
                    subtitle: "CBDR-RC: trách nhiệm chung nhưng khác biệt",
                    icon: <CheckCircleOutlined />,
                    content: {
                        main: "Nguyên tắc CBDR-RC là cách điều hoà lợi ích giữa các quốc gia dựa trên phát thải lịch sử và năng lực hiện tại.",
                        explanation: "Công bằng không chỉ là 'chia tiền': phải bảo đảm tiếng nói (thủ tục) và tôn trọng bản sắc/tri thức bản địa (công nhận).",
                        conclusion: "Với tổn thất vượt quá khả năng thích ứng, cần cơ chế Loss & Damage đủ lớn để các nước dễ tổn thương có thể phục hồi và cùng tham gia chuyển đổi chung."
                    },
                    keyPoints: [
                        "CBDR-RC: trách nhiệm chung nhưng khác biệt & năng lực tương ứng",
                        "Ba chiều công bằng: phân phối – thủ tục – công nhận",
                        "Loss & Damage: bù đắp tổn thất không thể thích ứng"
                    ]
                },
                {
                    title: "Đạo đức quốc tế & minh bạch",
                    subtitle: "Không gây hại; Liên đới",
                    icon: <ThunderboltOutlined />,
                    content: {
                        main: "Đạo đức quốc tế: không theo đuổi lợi ích nội địa bằng cách xuất khẩu ô nhiễm cho nước khác.",
                        explanation: "Ai gây nhiều – có khả năng hơn thì gánh nhiều hơn, thể hiện qua tài chính, công nghệ và cắt giảm thực chất.",
                        conclusion: "MRV độc lập giúp tạo lòng tin, ngăn 'xanh giả' và cho phép so sánh nỗ lực giữa các quốc gia."
                    },
                    keyPoints: [
                        "Không gây hại; Liên đới",
                        "Trách nhiệm theo năng lực – đóng góp",
                        "MRV: đo – báo cáo – thẩm tra độc lập"
                    ]
                }
            ]
        },
        {
            id: 'case-studies',
            title: 'Nghiên cứu tình huống',
            icon: <InfoCircleOutlined />,
            color: '#9c27b0',
            content: [
                {
                    title: "Case minh hoạ",
                    subtitle: "Các ví dụ thực tế",
                    icon: <InfoCircleOutlined />,
                    content: {
                        main: "Pakistan 2022 cho thấy: nạn nhân không nhất thiết là người gây ô nhiễm chính, nên cần Loss & Damage.",
                        explanation: "Khói cháy rừng Canada cho thấy ô nhiễm không dừng ở biên giới – cần cơ chế hợp tác và cảnh báo xuyên biên.",
                        conclusion: "ĐBSCL minh hoạ nhu cầu thích ứng của khu vực phát thải thấp nhưng rủi ro cao – cần tài chính và công nghệ để nâng sức chống chịu."
                    },
                    keyPoints: [
                        "Pakistan 2022: phát thải thấp, siêu lũ lớn → L&D",
                        "Khói Canada 2023: ô nhiễm xuyên biên → ngoại ứng khí quyển",
                        "ĐBSCL: xâm nhập mặn → thích ứng & tài chính – công nghệ"
                    ]
                },
                {
                    title: "Hệ giải pháp đa cấp",
                    subtitle: "Từ quốc gia đến toàn cầu",
                    icon: <GlobalOutlined />,
                    content: {
                        main: "Trong nước: gắn giá với phát thải nhưng đi kèm cơ chế hoàn trả/hỗ trợ nhóm dễ tổn thương; bảo đảm chuyển đổi công bằng cho lao động bị ảnh hưởng.",
                        explanation: "Giữa quốc gia: hài hoà chuẩn và kết nối công cụ chính sách để tránh rò rỉ carbon.",
                        conclusion: "Toàn cầu: đặt mục tiêu ràng buộc, thiết kế tài chính khí hậu và Loss & Damage đủ lớn, cùng cơ chế chuyển giao công nghệ công bằng."
                    },
                    keyPoints: [
                        "Trong nước: định giá carbon + hoàn trả; xoá trợ cấp bẩn; Just Transition",
                        "Giữa quốc gia: chuẩn chung; kết nối ETS/thuế carbon; tránh rò rỉ",
                        "Toàn cầu: mục tiêu ràng buộc; tài chính khí hậu + L&D; chuyển giao công nghệ"
                    ]
                },
                {
                    title: "Kết luận",
                    subtitle: "Hành động đa cấp để bảo vệ lợi ích nhân loại tối cao",
                    icon: <HeartOutlined />,
                    content: {
                        main: "Bảo vệ môi trường là lợi ích nhân loại tối cao, nhưng chỉ thành hiện thực khi được nội địa hoá vào lợi ích dân tộc và cụ thể hoá trong chính sách bảo vệ người lao động và cộng đồng dễ tổn thương.",
                        explanation: "Kêu gọi: hành động công bằng – minh bạch – đoàn kết ở cả ba cấp.",
                        conclusion: "Điều hoà giai cấp – dân tộc – nhân loại theo chuẩn mực Công lý khí hậu & Đạo đức quốc tế."
                    },
                    keyPoints: [
                        "Điều hoà giai cấp – dân tộc – nhân loại",
                        "Chuẩn mực: Công lý khí hậu & Đạo đức quốc tế",
                        "Hành động đa cấp để bảo vệ lợi ích nhân loại tối cao"
                    ]
                }
            ]
        }
    ];

    return (
        <div className="philosophy-page">
            <div className="page-header">
                <Title level={1} className="page-title">
                    Chủ nghĩa xã hội khoa học và công lý khí hậu
                </Title>
                <Paragraph className="page-description">
                    Chủ nghĩa xã hội khoa học chỉ ra con đường giải phóng nhân loại khỏi áp bức, bóc lột và cả khỏi
                    cuộc khủng hoảng sinh thái. Nó đề xuất xây dựng một xã hội mới dựa trên nguyên tắc công bằng,
                    đoàn kết và phát triển bền vững để giải quyết vấn đề biến đổi khí hậu.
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

export default ScientificSocialism;

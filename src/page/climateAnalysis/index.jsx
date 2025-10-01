import React from 'react';
import { Card, Row, Col, Typography, Timeline, Statistic, Divider, Tag, Alert } from 'antd';
import {
    GlobalOutlined,
    TeamOutlined,
    EnvironmentOutlined,
    BulbOutlined,
    RiseOutlined,
    CrownOutlined,
    ExclamationCircleOutlined,
    CheckCircleOutlined,
    WarningOutlined
} from '@ant-design/icons';
import './index.scss';

const { Title, Paragraph, Text } = Typography;

const ClimateAnalysis = () => {
    const classInterests = [
        {
            title: "Giai cấp tư sản",
            description: "Hưởng lợi từ khai thác tài nguyên và sản xuất công nghiệp",
            characteristics: [
                "Kiểm soát các tập đoàn đa quốc gia gây ô nhiễm",
                "Tích lũy tư bản từ việc khai thác tài nguyên thiên nhiên",
                "Chuyển gánh nặng môi trường sang các nước nghèo",
                "Chống lại các chính sách môi trường nghiêm ngặt"
            ],
            impact: "Gây ra phần lớn lượng khí thải CO2 toàn cầu",
            color: "red"
        },
        {
            title: "Giai cấp công nhân",
            description: "Phải chịu hậu quả trực tiếp của ô nhiễm môi trường",
            characteristics: [
                "Làm việc trong các ngành công nghiệp gây ô nhiễm",
                "Sống ở những khu vực bị ô nhiễm nặng nhất",
                "Không có tiếng nói trong quyết định chính sách môi trường",
                "Phải gánh chịu chi phí y tế do ô nhiễm"
            ],
            impact: "Là nạn nhân chính của biến đổi khí hậu",
            color: "blue"
        },
        {
            title: "Giai cấp nông dân",
            description: "Bị ảnh hưởng nặng nề bởi biến đổi khí hậu",
            characteristics: [
                "Phụ thuộc vào thời tiết và khí hậu",
                "Không có khả năng thích ứng với biến đổi khí hậu",
                "Mất mùa do hạn hán, lũ lụt",
                "Phải di cư do mất đất canh tác"
            ],
            impact: "Là nhóm dễ bị tổn thương nhất",
            color: "green"
        }
    ];

    const nationalInterests = [
        {
            country: "Các nước phát triển (G7, EU)",
            characteristics: [
                "Đã hoàn thành quá trình công nghiệp hóa",
                "Có tiềm lực kinh tế và công nghệ mạnh",
                "Gây ra phần lớn lượng khí thải lịch sử",
                "Có khả năng thích ứng với biến đổi khí hậu"
            ],
            position: "Chống lại các cam kết giảm phát thải nghiêm ngặt",
            responsibility: "Phải có trách nhiệm lịch sử và hỗ trợ các nước nghèo",
            color: "red"
        },
        {
            country: "Các nước đang phát triển (BRICS)",
            characteristics: [
                "Đang trong quá trình công nghiệp hóa",
                "Cần phát triển kinh tế để nâng cao đời sống",
                "Gây ra lượng khí thải ngày càng tăng",
                "Có tiềm lực kinh tế nhưng chưa đủ mạnh"
            ],
            position: "Đòi hỏi quyền phát triển và hỗ trợ từ các nước giàu",
            responsibility: "Cần chuyển đổi sang mô hình phát triển bền vững",
            color: "orange"
        },
        {
            country: "Các nước nghèo nhất (LDCs)",
            characteristics: [
                "Chưa hoàn thành quá trình công nghiệp hóa",
                "Gây ra ít khí thải nhưng bị ảnh hưởng nặng nhất",
                "Không có khả năng thích ứng với biến đổi khí hậu",
                "Phụ thuộc vào hỗ trợ quốc tế"
            ],
            position: "Đòi hỏi công lý khí hậu và hỗ trợ từ cộng đồng quốc tế",
            responsibility: "Cần được hỗ trợ để phát triển bền vững",
            color: "blue"
        }
    ];

    const contradictions = [
        {
            type: "Mâu thuẫn giai cấp",
            description: "Giữa giai cấp tư sản (hưởng lợi) và giai cấp công nhân/nông dân (chịu thiệt)",
            examples: [
                "Tập đoàn dầu khí kiếm lợi nhuận khổng lồ trong khi công nhân phải chịu ô nhiễm",
                "Các công ty hóa chất gây ô nhiễm nước nhưng người dân phải gánh chịu hậu quả",
                "Các nhà máy điện than gây ô nhiễm không khí nhưng công nhân không có lựa chọn khác"
            ],
            solution: "Cần có sự kiểm soát của nhà nước và sự tham gia của người dân"
        },
        {
            type: "Mâu thuẫn dân tộc",
            description: "Giữa các nước giàu (gây ô nhiễm) và các nước nghèo (chịu thiệt)",
            examples: [
                "Mỹ, EU gây ra phần lớn khí thải lịch sử nhưng các nước châu Phi phải gánh chịu hậu quả",
                "Các nước phát triển chuyển ngành công nghiệp gây ô nhiễm sang các nước đang phát triển",
                "Các nước giàu có khả năng thích ứng với biến đổi khí hậu trong khi các nước nghèo không có"
            ],
            solution: "Cần có hợp tác quốc tế và chia sẻ trách nhiệm công bằng"
        },
        {
            type: "Mâu thuẫn nhân loại",
            description: "Giữa lợi ích ngắn hạn của một số quốc gia và lợi ích dài hạn của nhân loại",
            examples: [
                "Các nước từ chối giảm phát thải vì lo ngại ảnh hưởng đến tăng trưởng kinh tế",
                "Các tập đoàn đa quốc gia đặt lợi nhuận lên trên môi trường",
                "Các chính phủ ưu tiên lợi ích quốc gia trước lợi ích toàn cầu"
            ],
            solution: "Cần có tầm nhìn dài hạn và đạo đức quốc tế"
        }
    ];

    const whyNotNational = [
        {
            reason: "Tính toàn cầu của biến đổi khí hậu",
            description: "Khí thải CO2 không có biên giới, lan tỏa khắp toàn cầu",
            details: [
                "Khí thải từ một nước ảnh hưởng đến khí hậu toàn cầu",
                "Không có 'hàng rào' nào ngăn cản khí thải lan tỏa",
                "Hiệu ứng nhà kính là hiện tượng toàn cầu"
            ],
            icon: <GlobalOutlined />
        },
        {
            reason: "Sự phụ thuộc lẫn nhau về kinh tế",
            description: "Nền kinh tế toàn cầu hóa tạo ra sự phụ thuộc lẫn nhau",
            details: [
                "Chuỗi cung ứng toàn cầu làm cho ô nhiễm lan tỏa",
                "Thương mại quốc tế chuyển gánh nặng môi trường",
                "Đầu tư nước ngoài mang theo công nghệ gây ô nhiễm"
            ],
            icon: <TeamOutlined />
        },
        {
            reason: "Sự bất công trong phân chia trách nhiệm",
            description: "Các nước gây ô nhiễm không chịu trách nhiệm tương ứng",
            details: [
                "Các nước giàu gây ra phần lớn khí thải nhưng không chịu trách nhiệm",
                "Các nước nghèo phải gánh chịu hậu quả mà không có khả năng ứng phó",
                "Thiếu cơ chế phân chia trách nhiệm công bằng"
            ],
            icon: <ExclamationCircleOutlined />
        },
        {
            reason: "Sự cần thiết của hợp tác quốc tế",
            description: "Chỉ có hợp tác quốc tế mới có thể giải quyết vấn đề",
            details: [
                "Cần có các hiệp định quốc tế về giảm phát thải",
                "Cần có cơ chế hỗ trợ tài chính và công nghệ",
                "Cần có sự giám sát và thực thi quốc tế"
            ],
            icon: <CheckCircleOutlined />
        }
    ];

    const climateJustice = [
        {
            principle: "Nguyên tắc trách nhiệm chung nhưng có phân biệt",
            description: "Tất cả các nước đều có trách nhiệm nhưng mức độ khác nhau",
            application: [
                "Các nước phát triển phải có trách nhiệm lớn hơn",
                "Các nước đang phát triển có quyền phát triển",
                "Các nước nghèo nhất cần được hỗ trợ"
            ]
        },
        {
            principle: "Nguyên tắc công bằng giữa các thế hệ",
            description: "Không được để các thế hệ tương lai gánh chịu hậu quả",
            application: [
                "Phát triển bền vững không làm tổn hại đến tương lai",
                "Bảo tồn tài nguyên cho các thế hệ sau",
                "Đầu tư vào công nghệ sạch"
            ]
        },
        {
            principle: "Nguyên tắc đoàn kết quốc tế",
            description: "Các nước phải đoàn kết để giải quyết vấn đề chung",
            application: [
                "Hỗ trợ tài chính và công nghệ cho các nước nghèo",
                "Chia sẻ kinh nghiệm và bài học",
                "Xây dựng các cơ chế hợp tác hiệu quả"
            ]
        }
    ];

    const internationalEthics = [
        {
            aspect: "Đạo đức trong quan hệ quốc tế",
            description: "Các nước phải có trách nhiệm đạo đức với nhau",
            requirements: [
                "Không được chuyển gánh nặng môi trường sang nước khác",
                "Phải hỗ trợ các nước bị ảnh hưởng bởi biến đổi khí hậu",
                "Phải tôn trọng quyền phát triển của các nước nghèo"
            ]
        },
        {
            aspect: "Đạo đức trong thương mại quốc tế",
            description: "Thương mại phải tuân thủ các nguyên tắc môi trường",
            requirements: [
                "Không được xuất khẩu công nghệ gây ô nhiễm",
                "Phải tuân thủ các tiêu chuẩn môi trường quốc tế",
                "Phải chia sẻ công nghệ sạch"
            ]
        },
        {
            aspect: "Đạo đức trong đầu tư quốc tế",
            description: "Đầu tư phải có trách nhiệm với môi trường",
            requirements: [
                "Không được đầu tư vào các dự án gây ô nhiễm",
                "Phải tuân thủ các tiêu chuẩn môi trường",
                "Phải có kế hoạch bảo vệ môi trường"
            ]
        }
    ];

    return (
        <div className="climate-analysis-page">
            {/* Hero Section */}
            <div className="hero-section">
                <div className="hero-content">
                    <Title level={1} className="hero-title">
                        Phân tích mối quan hệ giai cấp-dân tộc-nhân loại trong biến đổi khí hậu
                    </Title>
                    <Paragraph className="hero-description">
                        Biến đổi khí hậu không chỉ là vấn đề môi trường mà còn là vấn đề của công lý xã hội.
                        Phân tích từ góc độ triết học Mác-Lênin giúp chúng ta hiểu được nguyên nhân sâu xa
                        và tìm ra giải pháp căn bản cho vấn đề này.
                    </Paragraph>
                </div>
            </div>

            {/* Class Interests Analysis */}
            <div className="class-interests-section">
                <Title level={2} className="section-title">Mối quan hệ giai cấp trong vấn đề môi trường</Title>
                <Paragraph className="section-intro">
                    Theo phân tích của Marx, mâu thuẫn giai cấp thể hiện rõ ràng trong vấn đề môi trường.
                    Các giai cấp khác nhau có lợi ích và trách nhiệm khác nhau đối với biến đổi khí hậu.
                </Paragraph>

                <Row gutter={[24, 24]}>
                    {classInterests.map((classItem, index) => (
                        <Col xs={24} md={8} key={index}>
                            <Card className="class-card" hoverable>
                                <div className="class-header">
                                    <Tag color={classItem.color} className="class-tag">
                                        {classItem.title}
                                    </Tag>
                                </div>
                                <Title level={4}>{classItem.description}</Title>
                                <Divider />
                                <div className="characteristics">
                                    <Title level={5}>Đặc điểm:</Title>
                                    <ul>
                                        {classItem.characteristics.map((char, idx) => (
                                            <li key={idx}>
                                                <Text>{char}</Text>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <Alert
                                    message={classItem.impact}
                                    type={classItem.color === 'red' ? 'error' : classItem.color === 'blue' ? 'info' : 'success'}
                                    showIcon
                                />
                            </Card>
                        </Col>
                    ))}
                </Row>
            </div>

            {/* National Interests Analysis */}
            <div className="national-interests-section">
                <Title level={2} className="section-title">Mối quan hệ dân tộc trong vấn đề môi trường</Title>
                <Paragraph className="section-intro">
                    Sự phát triển không đồng đều giữa các quốc gia tạo ra mâu thuẫn trong việc ứng phó với biến đổi khí hậu.
                    Các nước có trình độ phát triển khác nhau có lợi ích và khả năng ứng phó khác nhau.
                </Paragraph>

                <Row gutter={[24, 24]}>
                    {nationalInterests.map((country, index) => (
                        <Col xs={24} md={8} key={index}>
                            <Card className="country-card" hoverable>
                                <div className="country-header">
                                    <Tag color={country.color} className="country-tag">
                                        {country.country}
                                    </Tag>
                                </div>
                                <div className="characteristics">
                                    <Title level={5}>Đặc điểm:</Title>
                                    <ul>
                                        {country.characteristics.map((char, idx) => (
                                            <li key={idx}>
                                                <Text>{char}</Text>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <Divider />
                                <div className="position">
                                    <Title level={5}>Vị thế:</Title>
                                    <Text>{country.position}</Text>
                                </div>
                                <div className="responsibility">
                                    <Title level={5}>Trách nhiệm:</Title>
                                    <Text>{country.responsibility}</Text>
                                </div>
                            </Card>
                        </Col>
                    ))}
                </Row>
            </div>

            {/* Contradictions Analysis */}
            <div className="contradictions-section">
                <Title level={2} className="section-title">Mâu thuẫn giai cấp-dân tộc-nhân loại</Title>
                <Paragraph className="section-intro">
                    Ba loại mâu thuẫn này tương tác với nhau, tạo ra sự phức tạp trong việc giải quyết vấn đề biến đổi khí hậu.
                    Chỉ có thể giải quyết khi nhận thức được và giải quyết được cả ba loại mâu thuẫn này.
                </Paragraph>

                <Row gutter={[24, 24]}>
                    {contradictions.map((contradiction, index) => (
                        <Col xs={24} md={8} key={index}>
                            <Card className="contradiction-card" hoverable>
                                <div className="contradiction-header">
                                    <Tag color="red" className="contradiction-tag">
                                        {contradiction.type}
                                    </Tag>
                                </div>
                                <Title level={4}>{contradiction.description}</Title>
                                <Divider />
                                <div className="examples">
                                    <Title level={5}>Ví dụ:</Title>
                                    <ul>
                                        {contradiction.examples.map((example, idx) => (
                                            <li key={idx}>
                                                <Text>{example}</Text>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <Alert
                                    message={`Giải pháp: ${contradiction.solution}`}
                                    type="info"
                                    showIcon
                                />
                            </Card>
                        </Col>
                    ))}
                </Row>
            </div>

            {/* Why Not National Section */}
            <div className="why-not-national-section">
                <Title level={2} className="section-title">Tại sao vấn đề môi trường không thể được giải quyết chỉ trong phạm vi một quốc gia?</Title>
                <Paragraph className="section-intro">
                    Theo phân tích của Lenin về chủ nghĩa đế quốc và sự phụ thuộc lẫn nhau của các quốc gia,
                    vấn đề biến đổi khí hậu có tính chất toàn cầu và không thể được giải quyết bởi một quốc gia đơn lẻ.
                </Paragraph>

                <Row gutter={[24, 24]}>
                    {whyNotNational.map((reason, index) => (
                        <Col xs={24} md={12} key={index}>
                            <Card className="reason-card" hoverable>
                                <div className="reason-header">
                                    <div className="reason-icon">
                                        {reason.icon}
                                    </div>
                                    <Title level={4}>{reason.reason}</Title>
                                </div>
                                <Paragraph>{reason.description}</Paragraph>
                                <Divider />
                                <div className="details">
                                    <Title level={5}>Chi tiết:</Title>
                                    <ul>
                                        {reason.details.map((detail, idx) => (
                                            <li key={idx}>
                                                <Text>{detail}</Text>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </Card>
                        </Col>
                    ))}
                </Row>
            </div>

            {/* Climate Justice Section */}
            <div className="climate-justice-section">
                <Title level={2} className="section-title">Công lý khí hậu</Title>
                <Paragraph className="section-intro">
                    Công lý khí hậu là nguyên tắc phân chia công bằng trách nhiệm và gánh nặng trong ứng phó biến đổi khí hậu.
                    Đây là nền tảng đạo đức cho việc giải quyết vấn đề biến đổi khí hậu.
                </Paragraph>

                <Row gutter={[24, 24]}>
                    {climateJustice.map((principle, index) => (
                        <Col xs={24} md={8} key={index}>
                            <Card className="principle-card" hoverable>
                                <div className="principle-header">
                                    <Tag color="green" className="principle-tag">
                                        {principle.principle}
                                    </Tag>
                                </div>
                                <Title level={4}>{principle.description}</Title>
                                <Divider />
                                <div className="application">
                                    <Title level={5}>Ứng dụng:</Title>
                                    <ul>
                                        {principle.application.map((app, idx) => (
                                            <li key={idx}>
                                                <Text>{app}</Text>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </Card>
                        </Col>
                    ))}
                </Row>
            </div>

            {/* International Ethics Section */}
            <div className="international-ethics-section">
                <Title level={2} className="section-title">Đạo đức quốc tế</Title>
                <Paragraph className="section-intro">
                    Đạo đức quốc tế trong vấn đề biến đổi khí hậu đòi hỏi các quốc gia phải có trách nhiệm với nhau
                    và với nhân loại nói chung. Đây là cơ sở cho việc xây dựng các cơ chế hợp tác quốc tế.
                </Paragraph>

                <Row gutter={[24, 24]}>
                    {internationalEthics.map((aspect, index) => (
                        <Col xs={24} md={8} key={index}>
                            <Card className="ethics-card" hoverable>
                                <div className="ethics-header">
                                    <Tag color="blue" className="ethics-tag">
                                        {aspect.aspect}
                                    </Tag>
                                </div>
                                <Title level={4}>{aspect.description}</Title>
                                <Divider />
                                <div className="requirements">
                                    <Title level={5}>Yêu cầu:</Title>
                                    <ul>
                                        {aspect.requirements.map((req, idx) => (
                                            <li key={idx}>
                                                <Text>{req}</Text>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </Card>
                        </Col>
                    ))}
                </Row>
            </div>

            {/* Conclusion Section */}
            <div className="conclusion-section">
                <Card className="conclusion-card">
                    <Title level={2}>Kết luận</Title>
                    <Paragraph>
                        Phân tích từ góc độ triết học Mác-Lênin cho thấy rằng biến đổi khí hậu không chỉ là vấn đề môi trường
                        mà còn là vấn đề của công lý xã hội. Mâu thuẫn giữa lợi ích giai cấp, dân tộc và nhân loại tạo ra
                        sự phức tạp trong việc giải quyết vấn đề này.
                    </Paragraph>
                    <Paragraph>
                        Vấn đề biến đổi khí hậu không thể được giải quyết chỉ trong phạm vi một quốc gia vì tính chất toàn cầu
                        của nó và sự phụ thuộc lẫn nhau của các quốc gia. Chỉ có thể giải quyết thông qua hợp tác quốc tế
                        dựa trên nguyên tắc công lý khí hậu và đạo đức quốc tế.
                    </Paragraph>
                    <Paragraph>
                        Giải pháp căn bản là cần có sự chuyển đổi sang mô hình phát triển bền vững, dựa trên nguyên tắc
                        công bằng, đoàn kết và chia sẻ trách nhiệm giữa các giai cấp, dân tộc và thế hệ.
                    </Paragraph>
                </Card>
            </div>
        </div>
    );
};

export default ClimateAnalysis;

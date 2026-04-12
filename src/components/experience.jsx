import React from "react";
import nus from "../img/nus_logo.jpeg";
import paypal from "../img/paypal_logo.png";
import agoda from "../img/agoda_logo.jpeg";
import i2r from '../img/astar_i2r_horizontal-logo_rgb.png';
import ocbc from '../img/ocbc_logo.jpg';

class Experience extends React.Component {
    constructor() {
        super();
        this.state = {
            experience: [
                {
                    id: 0,
                    company: "OCBC",
                    logo: ocbc,
                    title: "Data Scientist",
                    Responsibility: ["Central AI service"],
                    Date: "2025 - Present"
                },
                {
                    id: 1,
                    company: "Institute for Infocomm Research, Agency of Science Technology & Research",
                    logo: i2r,
                    title: "Research Engineer",
                    Responsibility: [
                        "Customize distributed training pipeline which utilize mosaic, pytorch and transformers library to customize distributed behavior which scales the training to 320 H100 GPU cards and train the MERaLION 2 model, also finetuning the whisper towards Singapore local context.",
                        "Structured 200k hours open-sourced speech data into uniformed huggingface datasets format to support training of large speech foundation model.",
                        "Research the methodologies of enhancing large language model to improve the multilingual consistency of the models using instruction finetuning.",
                        "Build Pytorch model training pipeline to improve speech evaluation for unseen data by introducing objective metric combining with human label. "
                    ],
                    Date: "2023 May - 2025 Oct"
                },
                {
                    id: 2,
                    company: "Agoda",
                    logo: agoda,
                    title: "Data Science and Machine Learning Intern",
                    Responsibility: [
                        "Design the system to support online reinforcement learning",
                        "Implement general Reinforcement Learning framework with different exploration algorithm",
                        "Adapt different use cases with respect to the framework"
                    ],
                    Date: "2022 Aug - 2023 May"
                },
                {
                    id: 3,
                    company: "NUS Ubicomp Lab",
                    logo: nus,
                    title: "Research Intern",
                    Responsibility: [
                        "Develop Android Application to support data collection from Esense earbuds device (Accelerometer, gyroscope)",
                        "Collect face touching activity data using earbuds sensor for 30 participants",
                        "Implement 1DCNN, LSTM model for activity recognition (classification)"
                    ],
                    Date: "2020 Dec - 2022 May"
                },
                {
                    id: 4,
                    company: "PayPal",
                    logo: paypal,
                    title: "Software Engineer Intern",
                    Responsibility: [
                        "Develop Internal Issue Tracker using ReactJS, Springboot and Mongo DB",
                        "Design API for website to fetch issue information from JIRA",
                        "Support Auto email of the summary and analysis of issue",
                        "Improve regression testing by creating java aspect to precreate data and fetch data directly during test time",
                        "Reduce regression test time by 40%"
                    ],
                    Date: "2021 Jan - 2021 July"
                }
            ]
        };
    }

    render() {
        return (
            <section id="experience" className="experience-mf sect-pt4 route">
                <div className="container">
                    <div className="row">
                        <div className="col-sm-12">
                            <div className="title-box text-center">
                                <h3 className="title-a">Work Experience</h3>
                                <p className="subtitle-a">Professional Experience</p>
                                <div className="line-mf"></div>
                            </div>
                        </div>
                    </div>
                    <div className="experience-timeline">
                        {this.state.experience.map((exp) => (
                            <div className="timeline-item" key={exp.id}>
                                <div className="timeline-dot"></div>
                                <div className="timeline-card">
                                    <div className="timeline-header">
                                        {exp.logo ? (
                                            <div className="company-logo-wrapper">
                                                <img src={exp.logo} alt={exp.company} className="company-logo" />
                                            </div>
                                        ) : (
                                            <div className="company-logo-fallback">
                                                {exp.company}
                                            </div>
                                        )}
                                        <div className="timeline-header-text">
                                            <h4 className="timeline-title">{exp.title}</h4>
                                            <h5 className="timeline-company">{exp.company}</h5>
                                            <span className="timeline-date">
                                                <i className="fa fa-calendar"></i> {exp.Date}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="timeline-body">
                                        <ul>
                                            {exp.Responsibility.map((item, i) => (
                                                <li key={i}>{item}</li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        );
    }
}

export default Experience;

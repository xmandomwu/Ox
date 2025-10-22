// 蓝鲸观测平台交互逻辑

class BlueWhalePlatform {
    constructor() {
        this.currentMenu = '项目';
        this.currentBusiness = '和平精英';
        this.isSidebarPinned = false;
        // 定义哪些菜单项有三级菜单
        this.thirdLevelMenus = {
            '自定义指标': ['指标插件', '数据采集', '自定义指标配置'],
            '自定义事件': ['事件插件', '事件采集', '事件配置'],
            '腾讯云监控': ['云监控插件', '云指标采集', '云配置'],
            'UE进程监控': ['进程插件', '进程采集', '进程配置'],
            '主机监控': ['主机插件', '主机采集', '主机配置'],
            '容器监控': ['容器插件', '容器采集', '容器配置'],
            '指标数据': ['指标插件', '指标采集', '指标配置'],
            '日志数据': ['日志插件', '日志采集', '日志配置'],
            '事件数据': ['事件插件', '事件采集', '事件配置'],
            '调用链数据': ['调用链插件', '调用链采集', '调用链配置'],
            'Profiling数据': ['Profiling插件', 'Profiling采集', 'Profiling配置'],
            'eBPF采集': ['eBPF插件', 'eBPF采集', 'eBPF配置'],
            '导入导出': ['导入插件', '导出插件', '配置管理']
        };
        
        // 业务诊断数据结构
        this.businessDiagnosisData = {
            '王者荣耀': {
                name: '王者荣耀',
                healthScore: 90,
                status: '良好',
                statusColor: '#52c41a',
                dimensions: {
                    serviceQuality: 90,    // 服务质量
                    alertQuality: 90,     // 告警质量
                    strategyCoverage: 90, // 策略覆盖度
                    dataCoverage: 10      // 数据覆盖度
                },
                aiSuggestions: [
                    '数据覆盖度较低，建议接入更多监控数据源',
                    '服务质量表现优秀，继续保持',
                    '告警策略配置完善，响应及时'
                ],
                dataIntegration: {
                    hostData: { status: 'complete', count: '100/100' },
                    containerData: { status: 'guide', text: '接入指引' },
                    logData: { status: 'guide', text: '接入指引' },
                    metricData: { status: 'guide', text: '接入指引' },
                    eventData: { status: 'guide', text: '接入指引' },
                    traceData: { status: 'guide', text: '接入指引' },
                    profilingData: { status: 'guide', text: '接入指引' }
                }
            },
            '和平精英': {
                name: '和平精英',
                healthScore: 75,
                status: '一般',
                statusColor: '#1890ff',
                dimensions: {
                    serviceQuality: 80,
                    alertQuality: 70,
                    strategyCoverage: 75,
                    dataCoverage: 75
                },
                aiSuggestions: [
                    '告警质量需要提升，建议优化告警策略',
                    '服务稳定性良好，可考虑增加更多监控维度',
                    '数据覆盖度中等，建议完善数据接入'
                ],
                dataIntegration: {
                    hostData: { status: 'complete', count: '85/100' },
                    containerData: { status: 'partial', count: '60/100' },
                    logData: { status: 'guide', text: '接入指引' },
                    metricData: { status: 'partial', count: '70/100' },
                    eventData: { status: 'guide', text: '接入指引' },
                    traceData: { status: 'guide', text: '接入指引' },
                    profilingData: { status: 'guide', text: '接入指引' }
                }
            },
            '代号破晓': {
                name: '代号破晓',
                healthScore: 60,
                status: '需优化',
                statusColor: '#fa8c16',
                dimensions: {
                    serviceQuality: 65,
                    alertQuality: 55,
                    strategyCoverage: 60,
                    dataCoverage: 60
                },
                aiSuggestions: [
                    '整体健康度偏低，建议全面检查监控配置',
                    '告警质量需要重点优化，增加告警策略',
                    '数据覆盖度不足，建议接入更多数据源'
                ],
                dataIntegration: {
                    hostData: { status: 'partial', count: '60/100' },
                    containerData: { status: 'guide', text: '接入指引' },
                    logData: { status: 'guide', text: '接入指引' },
                    metricData: { status: 'partial', count: '50/100' },
                    eventData: { status: 'guide', text: '接入指引' },
                    traceData: { status: 'guide', text: '接入指引' },
                    profilingData: { status: 'guide', text: '接入指引' }
                }
            },
            'SPEED飞车': {
                name: 'SPEED飞车',
                healthScore: 30,
                status: '危险',
                statusColor: '#f5222d',
                dimensions: {
                    serviceQuality: 35,
                    alertQuality: 25,
                    strategyCoverage: 30,
                    dataCoverage: 30
                },
                aiSuggestions: [
                    '业务健康度严重不足，需要紧急处理',
                    '建议立即检查服务状态和告警配置',
                    '数据接入严重不足，需要全面接入监控数据'
                ],
                dataIntegration: {
                    hostData: { status: 'guide', text: '接入指引' },
                    containerData: { status: 'guide', text: '接入指引' },
                    logData: { status: 'guide', text: '接入指引' },
                    metricData: { status: 'guide', text: '接入指引' },
                    eventData: { status: 'guide', text: '接入指引' },
                    traceData: { status: 'guide', text: '接入指引' },
                    profilingData: { status: 'guide', text: '接入指引' }
                }
            }
        };

        // 健康度评分算法
        this.healthScoreAlgorithm = {
            // 计算综合健康度评分
            calculateHealthScore: (dimensions) => {
                const weights = {
                    serviceQuality: 0.3,    // 服务质量权重30%
                    alertQuality: 0.25,     // 告警质量权重25%
                    strategyCoverage: 0.25, // 策略覆盖度权重25%
                    dataCoverage: 0.2       // 数据覆盖度权重20%
                };
                
                let totalScore = 0;
                for (const [dimension, score] of Object.entries(dimensions)) {
                    totalScore += score * weights[dimension];
                }
                return Math.round(totalScore);
            },
            
            // 根据评分获取状态
            getStatus: (score) => {
                if (score >= 85) return { status: '良好', color: '#52c41a' };
                if (score >= 70) return { status: '一般', color: '#1890ff' };
                if (score >= 50) return { status: '需优化', color: '#fa8c16' };
                return { status: '危险', color: '#f5222d' };
            }
        };

        // 定义每个菜单的面包屑路径
        this.menuBreadcrumbs = {
            '项目': ['项目'],
            '首页': ['首页'],
            '告警中心': ['告警中心'],
            'Issues': ['Issues'],
            '我的收藏': ['我的收藏'],
            '仪表盘': ['项目', '仪表盘'],
            '监控配置': ['项目', '监控配置'],
            '告警策略': ['项目', '监控配置', '告警策略'],
            '告警组': ['项目', '监控配置', '告警组'],
            '告警分派': ['项目', '监控配置', '告警分派'],
            '告警屏蔽': ['项目', '监控配置', '告警屏蔽'],
            '轮值': ['项目', '监控配置', '轮值'],
            '处理套餐': ['项目', '监控配置', '处理套餐'],
            'AI设置': ['项目', '监控配置', 'AI设置'],
            '订阅': ['项目', '监控配置', '订阅'],
            '数据探索': ['项目', '数据探索'],
            '指标': ['项目', '数据探索', '指标'],
            '日志': ['项目', '数据探索', '日志'],
            '事件': ['项目', '数据探索', '事件'],
            '调用链': ['项目', '数据探索', '调用链'],
            'Profiling': ['项目', '数据探索', 'Profiling'],
            '告警': ['项目', '数据探索', '告警'],
            '前端性能监控': ['项目', '前端性能监控'],
            '综合拨测': ['项目', '前端性能监控', '综合拨测'],
            '客户端监控': ['项目', '前端性能监控', '客户端监控'],
            'web端监控': ['项目', '前端性能监控', 'web端监控'],
            '应用性能监控': ['项目', '应用性能监控'],
            '应用服务': ['项目', '应用性能监控', '应用服务'],
            '调用链': ['项目', '应用性能监控', '调用链'],
            '自定义监控': ['项目', '自定义监控'],
            '自定义指标': ['项目', '自定义监控', '自定义指标'],
            '自定义事件': ['项目', '自定义监控', '自定义事件'],
            '腾讯云监控': ['项目', '自定义监控', '腾讯云监控'],
            'UE进程监控': ['项目', '自定义监控', 'UE进程监控'],
            '基础监控': ['项目', '基础监控'],
            '主机监控': ['项目', '基础监控', '主机监控'],
            '容器监控': ['项目', '基础监控', '容器监控'],
            '数据接入': ['项目', '数据接入'],
            '指标数据': ['项目', '数据接入', '指标数据'],
            '日志数据': ['项目', '数据接入', '日志数据'],
            '事件数据': ['项目', '数据接入', '事件数据'],
            '调用链数据': ['项目', '数据接入', '调用链数据'],
            'Profiling数据': ['项目', '数据接入', 'Profiling数据'],
            'eBPF采集': ['项目', '数据接入', 'eBPF采集'],
            '导入导出': ['项目', '数据接入', '导入导出']
        };
        
        // 定义同级菜单快速切换选项
        this.quickSwitchMenus = {
            '数据探索': ['指标', '日志', '事件', '调用链', 'Profiling', '告警'],
            '监控配置': ['告警策略', '告警组', '告警分派', '告警屏蔽', '轮值', '处理套餐', 'AI设置', '订阅'],
            '前端性能监控': ['综合拨测', '客户端监控', 'web端监控'],
            '应用性能监控': ['应用服务', '调用链'],
            '自定义监控': ['自定义指标', '自定义事件', '腾讯云监控', 'UE进程监控'],
            '基础监控': ['主机监控', '容器监控'],
            '数据接入': ['指标数据', '日志数据', '事件数据', '调用链数据', 'Profiling数据', 'eBPF采集', '导入导出']
        };
        
        this.init();
    }
    
    init() {
        this.bindEvents();
        this.updateThirdLevelMenu();
        // 初始化时确保sidebar显示（因为默认菜单是"项目"）
        this.showSidebar();
        // 初始化默认状态
        this.selectMenu('项目');
        // 初始化AI小鲸对话框
        this.initAiChatWidget();
        // 初始化仪表盘侧边栏
        this.initDashboardSidebar();
        // 默认选中仪表盘
        setTimeout(() => {
            this.selectThirdLevelMenu('仪表盘');
        }, 200);
        
        // 确保数据探索菜单默认收起
        setTimeout(() => {
            this.collapseDataExplorationMenu();
        }, 300);
    }
    
    // 初始化AI小鲸对话框
    initAiChatWidget() {
        const aiChatWidget = document.getElementById('aiChatWidget');
        const aiChatIcon = document.getElementById('aiChatIcon');
        if (!aiChatWidget || !aiChatIcon) return;
        
        // 收起按钮
        const minimizeBtn = document.getElementById('minimizeAiChat');
        if (minimizeBtn) {
            minimizeBtn.addEventListener('click', () => {
                aiChatWidget.classList.add('minimized');
                aiChatIcon.style.display = 'block';
            });
        }
        
        // 关闭按钮
        const closeBtn = document.getElementById('closeAiChat');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                aiChatWidget.style.display = 'none';
                aiChatIcon.style.display = 'none';
            });
        }
        
        // 点击小图标展开对话框
        aiChatIcon.addEventListener('click', () => {
            aiChatWidget.classList.remove('minimized');
            aiChatIcon.style.display = 'none';
        });
        
        // 绑定发送按钮事件
        const sendBtn = aiChatWidget.querySelector('.ai-send-btn');
        const inputField = aiChatWidget.querySelector('.ai-input-field');
        
        if (sendBtn && inputField) {
            sendBtn.addEventListener('click', () => {
                const message = inputField.value.trim();
                if (message) {
                    console.log('AI小鲸收到消息:', message);
                    inputField.value = '';
                }
            });
            
            // 回车发送
            inputField.addEventListener('keypress', (e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    sendBtn.click();
                }
            });
        }
        
        // 绑定建议按钮事件
        const promptBtns = aiChatWidget.querySelectorAll('.ai-prompt-btn');
        promptBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const text = btn.textContent.trim();
                console.log('点击了建议按钮:', text);
                if (inputField) {
                    inputField.value = text;
                    inputField.focus();
                }
            });
        });
        
        // 初始化Issue详情数据
        this.initIssueDetailData();
    }
    
    // 初始化仪表盘图表
    initDashboardCharts() {
        // 统一的配色方案
        this.chartColors = {
            primary: ['#1890ff', '#40a9ff', '#69c0ff', '#91d5ff'],
            secondary: ['#52c41a', '#73d13d', '#95de64', '#b7eb8f'],
            warning: ['#fa8c16', '#ffa940', '#ffc069', '#ffd591'],
            success: ['#52c41a', '#73d13d', '#95de64', '#b7eb8f'],
            neutral: ['#8c8c8c', '#bfbfbf', '#d9d9d9', '#f0f0f0'],
            accent: ['#722ed1', '#9254de', '#b37feb', '#d3adf7']
        };
        
        // 生成时间标签 (06:00-11:30, 30分钟间隔)
        const timeLabels = [];
        for (let hour = 6; hour <= 11; hour++) {
            for (let minute = 0; minute < 60; minute += 30) {
                const timeStr = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
                timeLabels.push(timeStr);
            }
        }
        
        // 初始化GRPC QPS图表
        this.initGrpcQpsChart(timeLabels);
        
        // 初始化GRPC请求时长图表
        this.initGrpcDurationChart(timeLabels);
        
        // 初始化缓存命中计数图表
        this.initCacheHitChart(timeLabels);
        
        // 初始化CPU使用率图表
        this.initCpuUsageChart(timeLabels);
        
        // 初始化内存使用情况图表
        this.initMemoryUsageChart(timeLabels);
        
        // 初始化网络流量图表
        this.initNetworkTrafficChart(timeLabels);
        
        // 初始化数据库连接数图表
        this.initDbConnectionChart(timeLabels);
        
        // 初始化API响应时间图表
        this.initApiResponseChart(timeLabels);
        
        // 初始化错误率图表
        this.initErrorRateChart(timeLabels);
        
        // 初始化磁盘IO图表
        this.initDiskIOChart(timeLabels);
        
        // 初始化容器数量图表
        this.initContainerCountChart(timeLabels);
        
        // 初始化服务可用性图表
        this.initServiceAvailabilityChart(timeLabels);
    }
    
    // GRPC QPS图表
    initGrpcQpsChart(timeLabels) {
        const ctx = document.getElementById('grpcQpsChart');
        if (!ctx) return;
        
        // 销毁已存在的图表
        if (window.grpcQpsChart && typeof window.grpcQpsChart.destroy === 'function') {
            window.grpcQpsChart.destroy();
        }
        
        const datasets = [
            { label: 'BenchAppMeta', data: this.generateData(3.8, 3.86, 0.02), borderColor: this.chartColors.primary[0], backgroundColor: this.chartColors.primary[0] + '20' },
            { label: 'BenchReleasedCl', data: this.generateData(3.8, 3.86, 0.01), borderColor: this.chartColors.primary[1], backgroundColor: this.chartColors.primary[1] + '20' },
            { label: 'GetAppID', data: this.generateData(3.8, 3.86, 0.015), borderColor: this.chartColors.primary[2], backgroundColor: this.chartColors.primary[2] + '20' },
            { label: 'GetAppMeta', data: this.generateData(3.8, 3.86, 0.01), borderColor: this.chartColors.primary[3], backgroundColor: this.chartColors.primary[3] + '20' },
            { label: 'GetCredential', data: this.generateData(3.82, 3.86, 0.04), borderColor: this.chartColors.warning[0], backgroundColor: this.chartColors.warning[0] + '20' },
            { label: 'GetCurrentCursorReminder', data: this.generateData(3.8, 3.86, 0.01), borderColor: this.chartColors.accent[0], backgroundColor: this.chartColors.accent[0] + '20' },
            { label: 'GetReleasedCl', data: this.generateData(3.8, 3.86, 0.01), borderColor: this.chartColors.secondary[0], backgroundColor: this.chartColors.secondary[0] + '20' },
            { label: 'GetReleasedHook', data: this.generateData(3.8, 3.86, 0.01), borderColor: this.chartColors.secondary[1], backgroundColor: this.chartColors.secondary[1] + '20' },
            { label: 'GetReleasedKv', data: this.generateData(3.8, 3.86, 0.01), borderColor: this.chartColors.secondary[2], backgroundColor: this.chartColors.secondary[2] + '20' }
        ];
        
        window.grpcQpsChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: timeLabels,
                datasets: datasets
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: false,
                        min: 3.8,
                        max: 3.86,
                        ticks: {
                            stepSize: 0.02
                        }
                    }
                },
                plugins: {
                    legend: {
                        display: true,
                        position: 'top'
                    }
                }
            }
        });
    }
    
    // GRPC请求时长图表
    initGrpcDurationChart(timeLabels) {
        const ctx = document.getElementById('grpcDurationChart');
        if (!ctx) return;
        
        // 销毁已存在的图表
        if (window.grpcDurationChart && typeof window.grpcDurationChart.destroy === 'function') {
            window.grpcDurationChart.destroy();
        }
        
        const datasets = [
            { label: 'GetAppID', data: this.generateData(0, 200, 50), borderColor: '#52c41a' },
            { label: 'GetAppMeta', data: this.generateData(0, 200, 30), borderColor: '#faad14' },
            { label: 'GetCredential', data: this.generateData(0, 200, 40), borderColor: '#f5222d' },
            { label: 'GetReleasedCl', data: this.generateData(0, 200, 35), borderColor: '#fa8c16' },
            { label: 'GetReleasedHook', data: this.generateData(0, 200, 150), borderColor: '#1890ff' },
            { label: 'GetReleasedKv', data: this.generateData(0, 200, 45), borderColor: '#722ed1' },
            { label: 'GetReleasedKvValue', data: this.generateData(0, 200, 25), borderColor: '#52c41a' },
            { label: 'ListAppReleasedGroups', data: this.generateData(0, 200, 30), borderColor: '#faad14' },
            { label: 'ListEventsMeta', data: this.generateData(0, 200, 35), borderColor: '#1890ff' }
        ];
        
        window.grpcDurationChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: timeLabels,
                datasets: datasets
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 200,
                        ticks: {
                            stepSize: 50,
                            callback: function(value) {
                                return value + 'ms';
                            }
                        }
                    }
                },
                plugins: {
                    legend: {
                        display: true,
                        position: 'top'
                    }
                }
            }
        });
    }
    
    // 缓存命中计数图表
    initCacheHitChart(timeLabels) {
        const ctx = document.getElementById('cacheHitChart');
        if (!ctx) return;
        
        // 销毁已存在的图表
        if (window.cacheHitChart && typeof window.cacheHitChart.destroy === 'function') {
            window.cacheHitChart.destroy();
        }
        
        const datasets = [
            { label: 'app-id', data: this.generateData(30, 70, 20), borderColor: '#52c41a' },
            { label: 'app-meta', data: this.generateData(30, 70, 15), borderColor: '#faad14' },
            { label: 'credential', data: this.generateData(30, 70, 25), borderColor: '#f5222d' },
            { label: 'release-ci', data: this.generateData(30, 70, 18), borderColor: '#fa8c16' },
            { label: 'release-hook', data: this.generateData(30, 70, 40), borderColor: '#1890ff' },
            { label: 'release-kv', data: this.generateData(30, 70, 20), borderColor: '#722ed1' },
            { label: 'released-group', data: this.generateData(30, 70, 15), borderColor: '#52c41a' }
        ];
        
        window.cacheHitChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: timeLabels,
                datasets: datasets
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: false,
                        min: 30,
                        max: 70,
                        ticks: {
                            stepSize: 10
                        }
                    }
                },
                plugins: {
                    legend: {
                        display: true,
                        position: 'top'
                    }
                }
            }
        });
    }
    
    // CPU使用率图表
    initCpuUsageChart(timeLabels) {
        const ctx = document.getElementById('cpuUsageChart');
        if (!ctx) return;
        
        const datasets = [
            { label: 'CPU Core 1', data: this.generateData(30, 80, 20), borderColor: this.chartColors.primary[0], backgroundColor: this.chartColors.primary[0] + '20' },
            { label: 'CPU Core 2', data: this.generateData(30, 80, 25), borderColor: this.chartColors.primary[1], backgroundColor: this.chartColors.primary[1] + '20' },
            { label: 'CPU Core 3', data: this.generateData(30, 80, 18), borderColor: this.chartColors.primary[2], backgroundColor: this.chartColors.primary[2] + '20' },
            { label: 'CPU Core 4', data: this.generateData(30, 80, 22), borderColor: this.chartColors.primary[3], backgroundColor: this.chartColors.primary[3] + '20' }
        ];
        
        this.createLineChart(ctx, timeLabels, datasets, '%');
    }
    
    // 内存使用情况图表
    initMemoryUsageChart(timeLabels) {
        const ctx = document.getElementById('memoryUsageChart');
        if (!ctx) return;
        
        const datasets = [
            { label: '已使用内存', data: this.generateData(4000, 8000, 800), borderColor: this.chartColors.warning[0], backgroundColor: this.chartColors.warning[0] + '20' },
            { label: '缓存', data: this.generateData(2000, 4000, 400), borderColor: this.chartColors.primary[1], backgroundColor: this.chartColors.primary[1] + '20' },
            { label: '可用内存', data: this.generateData(2000, 6000, 500), borderColor: this.chartColors.secondary[0], backgroundColor: this.chartColors.secondary[0] + '20' }
        ];
        
        this.createLineChart(ctx, timeLabels, datasets, 'MB');
    }
    
    // 网络流量图表
    initNetworkTrafficChart(timeLabels) {
        const ctx = document.getElementById('networkTrafficChart');
        if (!ctx) return;
        
        const datasets = [
            { label: '入站流量', data: this.generateData(100, 500, 100), borderColor: '#1890ff' },
            { label: '出站流量', data: this.generateData(80, 400, 80), borderColor: '#52c41a' }
        ];
        
        this.createLineChart(ctx, timeLabels, datasets, 'MB/s');
    }
    
    // 数据库连接数图表
    initDbConnectionChart(timeLabels) {
        const ctx = document.getElementById('dbConnectionChart');
        if (!ctx) return;
        
        const datasets = [
            { label: 'MySQL', data: this.generateData(50, 150, 30), borderColor: '#1890ff' },
            { label: 'Redis', data: this.generateData(100, 300, 50), borderColor: '#f5222d' },
            { label: 'MongoDB', data: this.generateData(30, 100, 20), borderColor: '#52c41a' }
        ];
        
        this.createLineChart(ctx, timeLabels, datasets, '个');
    }
    
    // API响应时间图表
    initApiResponseChart(timeLabels) {
        const ctx = document.getElementById('apiResponseChart');
        if (!ctx) return;
        
        const datasets = [
            { label: '/api/users', data: this.generateData(50, 200, 40), borderColor: '#52c41a' },
            { label: '/api/orders', data: this.generateData(100, 300, 60), borderColor: '#faad14' },
            { label: '/api/products', data: this.generateData(80, 250, 50), borderColor: '#1890ff' },
            { label: '/api/auth', data: this.generateData(30, 150, 30), borderColor: '#722ed1' }
        ];
        
        this.createLineChart(ctx, timeLabels, datasets, 'ms');
    }
    
    // 错误率图表
    initErrorRateChart(timeLabels) {
        const ctx = document.getElementById('errorRateChart');
        if (!ctx) return;
        
        const datasets = [
            { label: '4xx错误', data: this.generateData(0, 5, 1), borderColor: '#faad14' },
            { label: '5xx错误', data: this.generateData(0, 2, 0.5), borderColor: '#f5222d' },
            { label: '超时', data: this.generateData(0, 3, 0.8), borderColor: '#fa8c16' }
        ];
        
        this.createLineChart(ctx, timeLabels, datasets, '%');
    }
    
    // 磁盘IO图表
    initDiskIOChart(timeLabels) {
        const ctx = document.getElementById('diskIOChart');
        if (!ctx) return;
        
        const datasets = [
            { label: '读取速率', data: this.generateData(100, 500, 80), borderColor: '#1890ff' },
            { label: '写入速率', data: this.generateData(50, 300, 60), borderColor: '#52c41a' },
            { label: 'IOPS', data: this.generateData(1000, 3000, 500), borderColor: '#722ed1' }
        ];
        
        this.createLineChart(ctx, timeLabels, datasets, 'MB/s');
    }
    
    // 容器数量图表
    initContainerCountChart(timeLabels) {
        const ctx = document.getElementById('containerCountChart');
        if (!ctx) return;
        
        const datasets = [
            { label: 'Running', data: this.generateData(80, 120, 10), borderColor: '#52c41a' },
            { label: 'Pending', data: this.generateData(5, 15, 3), borderColor: '#faad14' },
            { label: 'Failed', data: this.generateData(0, 5, 2), borderColor: '#f5222d' },
            { label: 'Succeeded', data: this.generateData(200, 300, 30), borderColor: '#1890ff' }
        ];
        
        this.createLineChart(ctx, timeLabels, datasets, '个');
    }
    
    // 服务可用性图表
    initServiceAvailabilityChart(timeLabels) {
        const ctx = document.getElementById('serviceAvailabilityChart');
        if (!ctx) return;
        
        const datasets = [
            { label: 'API Gateway', data: this.generateData(98, 100, 0.5), borderColor: '#52c41a' },
            { label: 'Auth Service', data: this.generateData(97, 100, 0.8), borderColor: '#1890ff' },
            { label: 'Payment Service', data: this.generateData(96, 100, 1), borderColor: '#faad14' },
            { label: 'Notification Service', data: this.generateData(95, 100, 1.2), borderColor: '#722ed1' }
        ];
        
        this.createLineChart(ctx, timeLabels, datasets, '%');
    }
    
    // 通用折线图创建方法
    createLineChart(ctx, timeLabels, datasets, unit = '') {
        // 销毁已存在的图表
        const chartId = ctx.id;
        const chartInstance = window[chartId + 'Chart'];
        if (chartInstance && typeof chartInstance.destroy === 'function') {
            chartInstance.destroy();
        }
        
        window[chartId + 'Chart'] = new Chart(ctx, {
            type: 'line',
            data: {
                labels: timeLabels,
                datasets: datasets.map(ds => ({
                    ...ds,
                    fill: false,
                    tension: 0.3,
                    borderWidth: 2,
                    pointRadius: 0,
                    pointHoverRadius: 4
                }))
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: {
                    mode: 'index',
                    intersect: false
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: function(value) {
                                return value + unit;
                            }
                        }
                    },
                    x: {
                        ticks: {
                            maxRotation: 0,
                            autoSkip: true,
                            maxTicksLimit: 8
                        }
                    }
                },
                plugins: {
                    legend: {
                        display: true,
                        position: 'top',
                        labels: {
                            boxWidth: 12,
                            padding: 10,
                            font: {
                                size: 11
                            }
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(0, 0, 0, 0.8)',
                        padding: 10,
                        titleFont: {
                            size: 12
                        },
                        bodyFont: {
                            size: 11
                        }
                    }
                }
            }
        });
    }
    
    // 生成模拟数据
    generateData(min, max, variance) {
        const data = [];
        let current = (min + max) / 2;
        
        for (let i = 0; i < 12; i++) {
            // 添加一些随机波动
            const change = (Math.random() - 0.5) * variance;
            current = Math.max(min, Math.min(max, current + change));
            data.push(parseFloat(current.toFixed(2)));
        }
        
        return data;
    }
    
    // 初始化仪表盘侧边栏
    initDashboardSidebar() {
        const dashboardSidebar = document.getElementById('dashboardSidebar');
        if (!dashboardSidebar) return;
        
        // 绑定搜索框事件
        const searchInput = dashboardSidebar.querySelector('.dashboard-search-input');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                const searchTerm = e.target.value.toLowerCase();
                this.filterDashboardItems(searchTerm);
            });
        }
        
        // 绑定标签过滤器事件
        const tagInput = dashboardSidebar.querySelector('.tag-input');
        if (tagInput) {
            tagInput.addEventListener('input', (e) => {
                const tag = e.target.value.toLowerCase();
                this.filterByTag(tag);
            });
        }
        
        // 绑定新增标签按钮事件
        const addTagBtn = dashboardSidebar.querySelector('.add-tag-btn');
        if (addTagBtn) {
            addTagBtn.addEventListener('click', () => {
                console.log('添加新标签');
            });
        }
        
        // 绑定仪表盘项目点击事件
        const dashboardItems = dashboardSidebar.querySelectorAll('.dashboard-item');
        dashboardItems.forEach(item => {
            item.addEventListener('click', () => {
                // 移除其他项目的active状态
                dashboardItems.forEach(otherItem => {
                    otherItem.classList.remove('active');
                });
                // 添加当前项目的active状态
                item.classList.add('active');
                
                const itemText = item.querySelector('.item-text').textContent;
                console.log('选择仪表盘项目:', itemText);
            });
        });
        
        // 绑定分组展开/收起事件
        const groupHeaders = dashboardSidebar.querySelectorAll('.group-header');
        groupHeaders.forEach(header => {
            header.addEventListener('click', () => {
                const group = header.parentElement;
                const groupMenu = group.querySelector('.group-menu');
                const arrow = header.querySelector('.group-arrow');
                
                if (groupMenu.style.display === 'none') {
                    groupMenu.style.display = 'block';
                    arrow.style.transform = 'rotate(180deg)';
                } else {
                    groupMenu.style.display = 'none';
                    arrow.style.transform = 'rotate(0deg)';
                }
            });
        });
        
        // 绑定底部按钮事件
        const footerBtns = dashboardSidebar.querySelectorAll('.footer-btn');
        footerBtns.forEach((btn, index) => {
            btn.addEventListener('click', () => {
                if (index === 0) {
                    console.log('打开消息');
                } else {
                    console.log('打开设置');
                }
            });
        });
    }
    
    // 过滤仪表盘项目
    filterDashboardItems(searchTerm) {
        const dashboardItems = document.querySelectorAll('.dashboard-item');
        const dashboardGroups = document.querySelectorAll('.dashboard-group');
        
        dashboardItems.forEach(item => {
            const itemText = item.querySelector('.item-text').textContent.toLowerCase();
            if (itemText.includes(searchTerm)) {
                item.style.display = 'flex';
            } else {
                item.style.display = 'none';
            }
        });
        
        // 隐藏没有匹配项目的分组
        dashboardGroups.forEach(group => {
            const items = group.querySelectorAll('.dashboard-item');
            const visibleItems = Array.from(items).filter(item => item.style.display !== 'none');
            
            if (visibleItems.length === 0) {
                group.style.display = 'none';
            } else {
                group.style.display = 'block';
            }
        });
    }
    
    // 按标签过滤
    filterByTag(tag) {
        console.log('按标签过滤:', tag);
        // 这里可以实现标签过滤逻辑
    }
    
    bindEvents() {
        // 顶部导航菜单
        this.bindTopNavigation();
        
        // 业务切换
        this.bindBusinessSelector();
        
        // 导航菜单点击
        this.bindNavigationMenu();
        
        // 面包屑点击
        this.bindBreadcrumb();
        
        
        // 首页固定按钮
        this.bindPinButton();
        
        // 侧边栏鼠标事件
        this.bindSidebarEvents();
        
        
        // 收起状态下的hover交互
        this.bindCollapsedHoverEvents();
        
        
        
    }
    
    // 业务切换器事件
    
    // 顶部导航菜单事件
    bindTopNavigation() {
        const topNav = document.querySelector('.top-nav');
        
        // 使用事件委托处理顶部导航菜单点击
        topNav.addEventListener('click', (e) => {
            const navLink = e.target.closest('.nav-link[data-menu]');
            if (navLink) {
                e.preventDefault();
                const menuName = navLink.getAttribute('data-menu');
                
                // 更新顶部导航激活状态
                this.updateTopNavActiveState(menuName);
                
                // 选择菜单
                this.selectMenu(menuName);
                
                console.log('顶部导航菜单点击:', menuName);
            }
        });
    }
    
    bindBusinessSelector() {
        const businessItem = document.querySelector('.business-item');
        const businessDropdown = document.getElementById('businessDropdown');
        
        businessItem.addEventListener('click', (e) => {
            e.stopPropagation();
            businessDropdown.classList.toggle('show');
        });
        
        // 点击业务选项
        document.querySelectorAll('.business-option').forEach(option => {
            option.addEventListener('click', (e) => {
                e.stopPropagation();
                const business = option.textContent;
                this.switchBusiness(business);
                businessDropdown.classList.remove('show');
            });
        });
        
        // 点击外部关闭下拉
        document.addEventListener('click', () => {
            businessDropdown.classList.remove('show');
        });
    }
    
    // 导航菜单事件
    bindNavigationMenu() {
        // 一级菜单点击
        document.querySelectorAll('.nav-link[data-menu]').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const menuName = link.getAttribute('data-menu');
                const sidebar = document.getElementById('sidebar');
                
                // 如果侧边栏是收起状态，点击任何菜单都先展开侧边栏
                if (sidebar.classList.contains('collapsed')) {
                    this.expandSidebar();
                    return; // 展开后不执行其他逻辑，让用户再次点击
                }
                
                if (link.closest('.has-submenu')) {
                    this.toggleSubmenu(link);
                } else {
                    this.selectMenu(menuName);
                }
            });
        });
        
        // 二级菜单点击
        document.querySelectorAll('.submenu-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const menuName = link.getAttribute('data-menu');
                this.selectMenu(menuName);
                
                // 点击二级菜单后，一级菜单自动收起
                const parentItem = link.closest('.has-submenu');
                this.collapseSubmenu(parentItem);
                
                // 点击二级菜单后，整个左侧菜单栏自动收起（如果未固定）
                if (!this.isSidebarPinned) {
                    this.collapseSidebar();
                }
            });
        });
        
        // 三级菜单点击
        document.querySelectorAll('.third-level-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const menuName = link.getAttribute('data-menu');
                this.selectThirdLevelMenu(menuName);
            });
        });
    }
    
    // 面包屑事件
    bindBreadcrumb() {
        document.querySelectorAll('.breadcrumb-item').forEach(item => {
            // 点击面包屑项目显示下拉菜单
            item.addEventListener('click', (e) => {
                e.stopPropagation();
                this.toggleBreadcrumbDropdown(item);
            });
            
            // 绑定下拉选项点击事件
            const dropdown = item.querySelector('.breadcrumb-dropdown');
            if (dropdown) {
                dropdown.addEventListener('click', (e) => {
                    e.stopPropagation();
                });
                
                dropdown.querySelectorAll('.dropdown-option').forEach(option => {
                    option.addEventListener('click', (e) => {
                        e.stopPropagation();
                        const menuName = option.getAttribute('data-menu');
                        this.selectMenu(menuName);
                        this.closeAllBreadcrumbDropdowns();
                    });
                });
            }
        });
        
        // 点击其他地方关闭下拉菜单
        document.addEventListener('click', () => {
            this.closeAllBreadcrumbDropdowns();
        });
    }
    
    
    // 固定按钮事件
    bindPinButton() {
        const pinIcon = document.querySelector('.pin-icon');
        if (pinIcon) {
            pinIcon.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.togglePinSidebar();
            });
        }
    }
    
    // 侧边栏鼠标事件
    bindSidebarEvents() {
        const sidebar = document.getElementById('sidebar');
        
        if (!this.isSidebarPinned) {
            sidebar.addEventListener('mouseleave', () => {
                // 鼠标移出面板自动收起（这里简化处理，实际可以收起到更小的宽度）
                console.log('鼠标移出侧边栏');
            });
        }
    }
    
    // 切换业务
    
    switchBusiness(business) {
        this.currentBusiness = business;
        
        // 更新业务选择器显示
        document.querySelector('.business-item span').textContent = business;
        
        // 更新三级菜单
        this.updateThirdLevelMenu();
        
        
        console.log(`切换到业务: ${business}`);
    }
    
    // 切换子菜单展开/收起
    toggleSubmenu(link) {
        const parentItem = link.closest('.has-submenu');
        const submenu = parentItem.querySelector('.submenu');
        const arrow = link.querySelector('.expand-arrow');
        
        if (submenu.classList.contains('expanded')) {
            this.collapseSubmenu(parentItem);
        } else {
            this.expandSubmenu(parentItem);
        }
    }
    
    // 展开子菜单
    expandSubmenu(parentItem) {
        const submenu = parentItem.querySelector('.submenu');
        const arrow = parentItem.querySelector('.expand-arrow');
        
        submenu.classList.add('expanded');
        arrow.textContent = '▼';
        arrow.style.transform = 'rotate(0deg)';
    }
    
    // 收起子菜单
    collapseSubmenu(parentItem) {
        const submenu = parentItem.querySelector('.submenu');
        const arrow = parentItem.querySelector('.expand-arrow');
        
        submenu.classList.remove('expanded');
        arrow.textContent = '▶';
        arrow.style.transform = 'rotate(0deg)';
    }
    
    // 选择菜单
    selectMenu(menuName) {
        this.currentMenu = menuName;
        
        // 更新菜单激活状态
        this.updateMenuActiveState(menuName);
        
        // 根据菜单类型决定顶部导航激活状态
        if (['首页', '告警中心', 'Issues', '我的收藏'].includes(menuName)) {
            // 顶部导航菜单，直接激活对应菜单
            this.updateTopNavActiveState(menuName);
        } else if (menuName === '项目') {
            // 项目菜单，激活项目
            this.updateTopNavActiveState('项目');
        } else {
            // 左侧菜单的子项，保持项目激活
            this.updateTopNavActiveState('项目');
        }
        
        // 更新面包屑
        this.updateBreadcrumb(menuName);
        
        // 显示Issues表格内容
        this.updatePageContent(menuName);
        
        // 根据菜单类型控制左侧面板显示
        if (menuName === '项目') {
            // 显示左侧面板
            this.showSidebar();
            // 更新三级菜单面板
            this.updateThirdLevelMenu();
            // 默认选中仪表盘
            setTimeout(() => {
                this.selectThirdLevelMenu('仪表盘');
            }, 100);
        } else if (['首页', '告警中心', 'Issues', '我的收藏'].includes(menuName)) {
            // 只有这些顶部导航菜单才完全隐藏左侧面板
            this.hideSidebar();
        } else {
            // 对于左侧菜单的子项（如"日志"、"指标"等），只收起而不隐藏
            this.showSidebar(); // 确保sidebar可见
            this.collapseSidebar(); // 但收起为图标模式
        }
        
        console.log(`选择菜单: ${menuName}`);
    }
    
    // 更新页面内容
    updatePageContent(menuName) {
        const issuesContent = document.getElementById('issuesContent');
        const homepageContent = document.getElementById('homepageContent');
        const favoritesContent = document.getElementById('favoritesContent');
        const alarmCenterContent = document.getElementById('alarmCenterContent');
        const dashboardSidebar = document.getElementById('dashboardSidebar');
        const dashboardContent = document.getElementById('dashboardContent');
        const businessDiagnosisDetail = document.getElementById('businessDiagnosisDetail');
        
        // 隐藏所有特殊内容
        if (issuesContent) {
            issuesContent.style.display = 'none';
        }
        if (homepageContent) {
            homepageContent.style.display = 'none';
        }
        if (favoritesContent) {
            favoritesContent.style.display = 'none';
        }
        if (alarmCenterContent) {
            alarmCenterContent.style.display = 'none';
        }
        if (dashboardSidebar) {
            dashboardSidebar.style.display = 'none';
        }
        if (dashboardContent) {
            dashboardContent.style.display = 'none';
        }
        
        // 隐藏业务诊断详情页面
        if (businessDiagnosisDetail) {
            businessDiagnosisDetail.style.display = 'none';
        }
        
        // 隐藏Issue详情页面
        const issueDetailDrawer = document.getElementById('issueDetailDrawer');
        if (issueDetailDrawer) {
            issueDetailDrawer.classList.remove('is-open');
            issueDetailDrawer.style.display = 'none';
            // 销毁图表实例
            this.destroyIssueCharts();
        }
        
        // 根据菜单名称显示对应内容
        if (menuName === 'Issues') {
            if (issuesContent) {
                issuesContent.style.display = 'block';
                // 初始化业务选择器
                setTimeout(() => {
                    this.initIssuesBusinessSelector();
                }, 100);
            }
        } else if (menuName === '首页') {
            if (homepageContent) {
                homepageContent.style.display = 'block';
            }
        } else if (menuName === '我的收藏') {
            if (favoritesContent) {
                favoritesContent.style.display = 'block';
                // 初始化收藏页面交互
                setTimeout(() => {
                    this.initFavoritesPage();
                }, 100);
            }
        } else if (menuName === '告警中心') {
            if (alarmCenterContent) {
                alarmCenterContent.style.display = 'block';
                // 初始化告警中心
                setTimeout(() => {
                    this.initAlarmCenter();
                }, 100);
            }
        } else if (menuName === '仪表盘') {
            if (dashboardSidebar) {
                dashboardSidebar.style.display = 'flex';
            }
            if (dashboardContent) {
                dashboardContent.style.display = 'block';
                // 初始化图表
                setTimeout(() => {
                    this.initDashboardCharts();
                }, 100);
            }
        }
    }
    
    // 选择三级菜单
    selectThirdLevelMenu(menuName) {
        // 更新三级菜单激活状态
        document.querySelectorAll('.third-level-link').forEach(link => {
            link.classList.remove('active');
        });
        
        const activeLink = document.querySelector(`[data-menu="${menuName}"]`);
        if (activeLink) {
            activeLink.classList.add('active');
        }
        
        // 更新面包屑，显示项目 > 仪表盘的结构
        this.updateBreadcrumbForThirdLevel(menuName);
        
        // 收起数据探索菜单
        this.collapseDataExplorationMenu();
        
        // 更新页面内容，显示对应的内容区域
        this.updatePageContent(menuName);
        
        console.log(`选择三级菜单: ${menuName}`);
    }
    
    // 更新三级菜单的面包屑
    updateBreadcrumbForThirdLevel(menuName) {
        const breadcrumb = document.getElementById('breadcrumb');
        if (breadcrumb) {
            const breadcrumbPath = ['项目', menuName];
            
            let breadcrumbHTML = '';
            
            breadcrumbPath.forEach((item, index) => {
                if (index > 0) {
                    breadcrumbHTML += '<span class="breadcrumb-separator">/</span>';
                }
                
                const isActive = index === breadcrumbPath.length - 1;
                const level = index + 1;
                
                // 根据级别生成不同的下拉选项
                let dropdownOptions = '';
                if (level === 1) {
                    // 一级菜单选项（包含所有顶部导航菜单）
                    dropdownOptions = `
                        <div class="dropdown-option" data-menu="项目">项目</div>
                        <div class="dropdown-option" data-menu="首页">首页</div>
                        <div class="dropdown-option" data-menu="告警中心">告警中心</div>
                        <div class="dropdown-option" data-menu="Issues">Issues</div>
                        <div class="dropdown-option" data-menu="我的收藏">我的收藏</div>
                    `;
                } else if (level === 2) {
                    // 二级菜单选项（项目下的所有菜单）
                    dropdownOptions = `
                        <div class="dropdown-option" data-menu="仪表盘">仪表盘</div>
                        <div class="dropdown-option" data-menu="监控告警">监控告警</div>
                        <div class="dropdown-option" data-menu="数据探索">数据探索</div>
                        <div class="dropdown-option" data-menu="前端性能监控">前端性能监控</div>
                        <div class="dropdown-option" data-menu="应用性能监控">应用性能监控</div>
                        <div class="dropdown-option" data-menu="自定义监控">自定义监控</div>
                        <div class="dropdown-option" data-menu="基础监控">基础监控</div>
                        <div class="dropdown-option" data-menu="数据接入">数据接入</div>
                    `;
                }
                
                breadcrumbHTML += `
                    <div class="breadcrumb-item ${isActive ? 'active' : ''}">
                        <span class="breadcrumb-text">${item}</span>
                        <span class="breadcrumb-dropdown-arrow">▼</span>
                        <div class="breadcrumb-dropdown">
                            ${dropdownOptions}
                        </div>
                    </div>
                `;
            });
            
            breadcrumb.innerHTML = breadcrumbHTML;
            
            // 重新绑定面包屑事件
            setTimeout(() => {
                this.bindBreadcrumb();
            }, 50);
        }
    }
    
    // 收起数据探索菜单
    collapseDataExplorationMenu() {
        const dataExplorationItem = document.querySelector('.has-submenu[data-menu="数据探索"]');
        if (dataExplorationItem) {
            const submenu = dataExplorationItem.querySelector('.submenu');
            const arrow = dataExplorationItem.querySelector('.expand-arrow');
            
            if (submenu && arrow) {
                submenu.style.display = 'none';
                arrow.style.transform = 'rotate(0deg)';
                dataExplorationItem.classList.remove('expanded');
            }
        }
    }
    
    // 更新菜单激活状态
    updateMenuActiveState(menuName) {
        // 清除所有激活状态
        document.querySelectorAll('.nav-link, .submenu-link').forEach(link => {
            link.classList.remove('active');
        });
        
        // 设置当前菜单为激活状态
        const activeLink = document.querySelector(`[data-menu="${menuName}"]`);
        if (activeLink) {
            activeLink.classList.add('active');
        }
    }
    
    // 更新顶部导航激活状态
    updateTopNavActiveState(menuName) {
        // 清除顶部导航所有激活状态
        document.querySelectorAll('.top-nav .nav-link').forEach(link => {
            link.classList.remove('active');
        });
        
        // 激活当前菜单
        const activeLink = document.querySelector(`.top-nav [data-menu="${menuName}"]`);
        if (activeLink) {
            activeLink.classList.add('active');
        }
    }
    
    // 更新面包屑
    updateBreadcrumb(menuName) {
        const breadcrumb = document.getElementById('breadcrumb');
        const breadcrumbPath = this.menuBreadcrumbs[menuName] || [menuName];
        
        let breadcrumbHTML = '';
        
        breadcrumbPath.forEach((item, index) => {
            if (index > 0) {
                breadcrumbHTML += '<span class="breadcrumb-separator">/</span>';
            }
            
            const isActive = index === breadcrumbPath.length - 1;
            const level = index + 1;
            
            // 根据级别生成不同的下拉选项
            let dropdownOptions = '';
            if (level === 1) {
                // 一级菜单选项（包含所有顶部导航菜单）
                dropdownOptions = `
                    <div class="dropdown-option" data-menu="项目">项目</div>
                    <div class="dropdown-option" data-menu="首页">首页</div>
                    <div class="dropdown-option" data-menu="告警中心">告警中心</div>
                    <div class="dropdown-option" data-menu="Issues">Issues</div>
                    <div class="dropdown-option" data-menu="我的收藏">我的收藏</div>
                `;
            } else if (level === 2) {
                // 二级菜单选项（项目下的主要模块）
                dropdownOptions = `
                    <div class="dropdown-option" data-menu="仪表盘">仪表盘</div>
                    <div class="dropdown-option" data-menu="监控配置">监控配置</div>
                    <div class="dropdown-option" data-menu="数据探索">数据探索</div>
                    <div class="dropdown-option" data-menu="前端性能监控">前端性能监控</div>
                    <div class="dropdown-option" data-menu="应用性能监控">应用性能监控</div>
                    <div class="dropdown-option" data-menu="自定义监控">自定义监控</div>
                    <div class="dropdown-option" data-menu="基础监控">基础监控</div>
                    <div class="dropdown-option" data-menu="数据接入">数据接入</div>
                `;
            } else if (level === 3) {
                // 三级菜单选项（根据二级菜单获取子菜单）
                const parentMenu = breadcrumbPath[1]; // 获取二级菜单名称
                const subMenus = this.quickSwitchMenus[parentMenu] || [];
                dropdownOptions = subMenus.map(subMenu => 
                    `<div class="dropdown-option" data-menu="${subMenu}">${subMenu}</div>`
                ).join('');
            }
            
            breadcrumbHTML += `
                <div class="breadcrumb-item ${isActive ? 'active' : ''}" data-level="${level}" data-menu="${item}">
                    <span class="breadcrumb-text">${item}</span>
                    <span class="breadcrumb-dropdown-arrow">▼</span>
                    <div class="breadcrumb-dropdown">
                        ${dropdownOptions}
                    </div>
                </div>
            `;
        });
        
        // 如果当前是一级菜单，需要添加一个空的二级菜单项
        if (breadcrumbPath.length === 1) {
            const currentMenu = breadcrumbPath[0];
            const subMenus = this.quickSwitchMenus[currentMenu] || [];
            
            if (subMenus.length > 0) {
                // 添加分隔符
                breadcrumbHTML += '<span class="breadcrumb-separator">/</span>';
                
                // 添加空的二级菜单项
                const dropdownOptions = subMenus.map(subMenu => 
                    `<div class="dropdown-option" data-menu="${subMenu}">${subMenu}</div>`
                ).join('');
                
                breadcrumbHTML += `
                    <div class="breadcrumb-item" data-level="2" data-menu="">
                        <span class="breadcrumb-text placeholder">请选择</span>
                        <span class="breadcrumb-dropdown-arrow">▼</span>
                        <div class="breadcrumb-dropdown">
                            ${dropdownOptions}
                        </div>
                    </div>
                `;
            }
        }
        
        breadcrumb.innerHTML = breadcrumbHTML;
        
        // 重新绑定事件
        this.bindBreadcrumb();
    }
    
    // 更新三级菜单
    updateThirdLevelMenu() {
        const thirdLevelPanel = document.getElementById('thirdLevelPanel');
        const thirdLevelMenu = thirdLevelPanel.querySelector('.third-level-menu');
        
        // 检查当前菜单是否有三级菜单
        const menus = this.thirdLevelMenus[this.currentMenu] || [];
        
        if (menus.length > 0) {
            // 有三级菜单，显示面板
            thirdLevelMenu.innerHTML = menus.map(menu => 
                `<li><a href="#" class="third-level-link" data-menu="${menu}">${menu}</a></li>`
            ).join('');
            
            // 重新绑定三级菜单事件
            this.bindThirdLevelMenuEvents();
            
            // 显示三级菜单面板
            thirdLevelPanel.classList.add('show');
        } else {
            // 没有三级菜单，隐藏面板
            thirdLevelPanel.classList.remove('show');
        }
    }
    
    // 绑定三级菜单事件
    bindThirdLevelMenuEvents() {
        document.querySelectorAll('.third-level-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const menuName = link.getAttribute('data-menu');
                this.selectThirdLevelMenu(menuName);
            });
        });
    }
    
    
    // 切换侧边栏固定状态
    togglePinSidebar() {
        this.isSidebarPinned = !this.isSidebarPinned;
        const pinIcon = document.querySelector('.pin-icon');
        
        if (this.isSidebarPinned) {
            pinIcon.textContent = '📍';
            pinIcon.style.color = '#1890ff';
        } else {
            pinIcon.textContent = '��';
            pinIcon.style.color = '';
        }
        
        console.log(`侧边栏固定状态: ${this.isSidebarPinned ? '已固定' : '未固定'}`);
    }
    
    // 收起侧边栏
    collapseSidebar() {
        const sidebar = document.getElementById('sidebar');
        sidebar.classList.add('collapsed');
        console.log('侧边栏已收起 - 应该只显示图标');
        console.log('sidebar display:', sidebar.style.display);
        console.log('sidebar classList:', sidebar.classList.toString());
    }
    
    // 展开侧边栏
    expandSidebar() {
        const sidebar = document.getElementById('sidebar');
        sidebar.classList.remove('collapsed');
        console.log('侧边栏已展开');
    }
    
    // 显示侧边栏
    showSidebar() {
        const sidebar = document.getElementById('sidebar');
        sidebar.style.display = 'block';
        // 显示时移除collapsed状态，恢复完整显示
        sidebar.classList.remove('collapsed');
        
        // 清理可能存在的tooltip
        const tooltip = document.querySelector('.menu-tooltip');
        if (tooltip) {
            tooltip.classList.remove('show');
        }
        
        // 清理可能存在的弹出菜单
        const popupMenu = document.querySelector('.sidebar-popup-menu');
        if (popupMenu) {
            popupMenu.classList.remove('show');
        }
        
        console.log('===== 侧边栏已显示 =====');
        console.log('display: block, collapsed: false');
        console.log('应该显示完整菜单（图标+文字）');
    }
    
    // 隐藏侧边栏
    hideSidebar() {
        const sidebar = document.getElementById('sidebar');
        sidebar.style.display = 'none';
        
        // 清理可能存在的tooltip
        const tooltip = document.querySelector('.menu-tooltip');
        if (tooltip) {
            tooltip.classList.remove('show');
        }
        
        // 清理可能存在的弹出菜单
        const popupMenu = document.querySelector('.sidebar-popup-menu');
        if (popupMenu) {
            popupMenu.classList.remove('show');
        }
        
        console.log('===== 侧边栏已隐藏 =====');
        console.log('display: none');
        console.log('sidebar完全不可见');
    }
    
    // 切换侧边栏显示状态
    toggleSidebar() {
        const sidebar = document.getElementById('sidebar');
        if (sidebar.classList.contains('collapsed')) {
            this.expandSidebar();
        } else {
            this.collapseSidebar();
        }
    }
    
    
    
    
    // 切换面包屑下拉菜单
    toggleBreadcrumbDropdown(item) {
        const dropdown = item.querySelector('.breadcrumb-dropdown');
        if (dropdown) {
            // 关闭其他下拉菜单
            this.closeAllBreadcrumbDropdowns();
            
            // 切换当前下拉菜单
            dropdown.classList.toggle('show');
        }
    }
    
    // 关闭所有面包屑下拉菜单
    closeAllBreadcrumbDropdowns() {
        document.querySelectorAll('.breadcrumb-dropdown').forEach(dropdown => {
            dropdown.classList.remove('show');
        });
    }
    
    // 收起状态下的hover交互事件
    bindCollapsedHoverEvents() {
        const sidebar = document.getElementById('sidebar');
        const navLinks = document.querySelectorAll('.nav-link');
        
        // 创建工具提示元素
        const tooltip = document.createElement('div');
        tooltip.className = 'menu-tooltip';
        sidebar.appendChild(tooltip);
        
        // 创建弹出菜单元素
        const popupMenu = document.createElement('div');
        popupMenu.className = 'sidebar-popup-menu';
        sidebar.appendChild(popupMenu);
        
        let hoverTimeout = null;
        let currentHoverLink = null;
        
        navLinks.forEach(link => {
            const menuName = link.getAttribute('data-menu');
            const isSubmenuParent = link.closest('.has-submenu');
            
            link.addEventListener('mouseenter', (e) => {
                if (!sidebar.classList.contains('collapsed')) return;
                
                // 清除之前的延迟隐藏
                if (hoverTimeout) {
                    clearTimeout(hoverTimeout);
                    hoverTimeout = null;
                }
                
                currentHoverLink = link;
                const rect = link.getBoundingClientRect();
                const sidebarRect = sidebar.getBoundingClientRect();
                
                // 显示工具提示
                tooltip.textContent = menuName;
                tooltip.style.top = `${rect.top - sidebarRect.top}px`;
                tooltip.classList.add('show');
                
                // 如果有子菜单，显示弹出菜单
                if (isSubmenuParent) {
                    this.showSubmenuPopup(menuName, rect, sidebarRect, popupMenu);
                } else {
                    // 没有子菜单时隐藏弹出菜单
                    popupMenu.classList.remove('show');
                }
            });
            
            link.addEventListener('mouseleave', (e) => {
                if (!sidebar.classList.contains('collapsed')) return;
                
                // 延迟隐藏，给用户时间移动到弹出菜单
                hoverTimeout = setTimeout(() => {
                    // 检查鼠标是否在弹出菜单上
                    if (!popupMenu.matches(':hover') && currentHoverLink !== link) {
                        tooltip.classList.remove('show');
                        popupMenu.classList.remove('show');
                        currentHoverLink = null;
                    }
                }, 150);
            });
        });
        
        // 弹出菜单的hover事件
        popupMenu.addEventListener('mouseenter', () => {
            // 清除隐藏延迟
            if (hoverTimeout) {
                clearTimeout(hoverTimeout);
                hoverTimeout = null;
            }
            popupMenu.classList.add('show');
            if (currentHoverLink) {
                const rect = currentHoverLink.getBoundingClientRect();
                const sidebarRect = sidebar.getBoundingClientRect();
                tooltip.style.top = `${rect.top - sidebarRect.top}px`;
                tooltip.classList.add('show');
            }
        });
        
        popupMenu.addEventListener('mouseleave', () => {
            // 延迟隐藏弹出菜单
            hoverTimeout = setTimeout(() => {
                popupMenu.classList.remove('show');
                tooltip.classList.remove('show');
                currentHoverLink = null;
            }, 150);
        });
    }
    
    // 显示子菜单弹出框
    showSubmenuPopup(menuName, linkRect, sidebarRect, popupMenu) {
        const submenuItems = this.quickSwitchMenus[menuName];
        if (!submenuItems || submenuItems.length === 0) return;
        
        // 构建弹出菜单HTML
        let popupHTML = `<div class="popup-menu-header">${menuName}</div>`;
        popupHTML += '<ul class="popup-menu-list">';
        
        submenuItems.forEach(item => {
            popupHTML += `
                <li class="popup-menu-item">
                    <a href="#" class="popup-menu-link" data-menu="${item}">${item}</a>
                </li>
            `;
        });
        
        popupHTML += '</ul>';
        
        popupMenu.innerHTML = popupHTML;
        popupMenu.style.top = `${linkRect.top - sidebarRect.top}px`;
        popupMenu.classList.add('show');
        
        // 绑定弹出菜单项的点击事件
        popupMenu.querySelectorAll('.popup-menu-link').forEach(link => {
            // 移除之前的事件监听器
            link.removeEventListener('click', this.handlePopupMenuClick);
            
            // 添加新的事件监听器
            this.handlePopupMenuClick = (e) => {
                e.preventDefault();
                const menuItem = link.getAttribute('data-menu');
                this.selectMenu(menuItem);
                popupMenu.classList.remove('show');
                const tooltip = document.querySelector('.menu-tooltip');
                if (tooltip) {
                    tooltip.classList.remove('show');
                }
            };
            
            link.addEventListener('click', this.handlePopupMenuClick);
        });
    }
    
    // 初始化告警中心
    initAlarmCenter() {
        // 概览卡片假数据渲染
        const fillKvList = (elId, items) => {
            const el = document.getElementById(elId);
            if (!el) return;
            el.innerHTML = items.map(it => `
                <li>
                    <span class="key">${it.name}</span>
                    <div class="bar"><span style="width:${it.rate}%"></span></div>
                    <span class="val">${it.rate}%</span>
                </li>
            `).join('');
        };

        // 告警类别数据
        fillKvList('alarmCategoryList', [
            { name: 'APM', rate: 43 },
            { name: '主机', rate: 12 },
            { name: '容器', rate: 5 },
            { name: '日志', rate: 4 },
            { name: '自定义', rate: 1 }
        ]);

        // 告警规则数据
        fillKvList('alarmRuleList', [
            { name: '磁盘IO使用率', rate: 43 },
            { name: '[kube pod] 的CPU执行周期...', rate: 9 },
            { name: 'CPU总使用率', rate: 5 },
            { name: 'OOM异常告警', rate: 3 },
            { name: '10_14_server_half_close_alert', rate: 2 }
        ]);

        // 指标ID数据
        fillKvList('metricIdList', [
            { name: 'IO使用率(io.util)', rate: 43 },
            { name: 'CPU就绪时间间隔阈值', rate: 9 },
            { name: 'CPU用户时间(cpu_user)', rate: 5 },
            { name: 'CPU使用率(cpu_summary.usage)', rate: 4 },
            { name: 'OMM 异常事件告警', rate: 1 }
        ]);

        // 目标IP数据
        fillKvList('targetIpList', [
            { name: '9.345.23.3', rate: 43 },
            { name: '30.34.245.64', rate: 9 },
            { name: '12.34.564.34', rate: 5 },
            { name: '30.57.78.123', rate: 4 },
            { name: '3.11.681.206', rate: 2 }
        ]);

        // 趋势图表：Chart.js堆叠柱状图
        const trendChartCtx = document.getElementById('alarmTrendChart');
        if (trendChartCtx) {
            // 销毁已存在的图表
            if (window.alarmTrendChart && typeof window.alarmTrendChart.destroy === 'function') {
                window.alarmTrendChart.destroy();
            }
            
            // 生成时间标签（近20分钟）
            const timeLabels = [];
            const now = new Date();
            for (let i = 19; i >= 0; i--) {
                const time = new Date(now.getTime() - i * 60000);
                timeLabels.push(time.getHours().toString().padStart(2, '0') + ':' + time.getMinutes().toString().padStart(2, '0'));
            }

            // 生成模拟数据
            const unrecoveredData = timeLabels.map(() => Math.floor(Math.random() * 8) + 1);
            const recoveredData = timeLabels.map(() => Math.floor(Math.random() * 6) + 2);
            const invalidData = timeLabels.map(() => Math.floor(Math.random() * 4) + 1);

            window.alarmTrendChart = new Chart(trendChartCtx, {
                type: 'bar',
                data: {
                    labels: timeLabels,
                    datasets: [
                        {
                            label: '未恢复',
                            data: unrecoveredData,
                            backgroundColor: '#ff4d4f',
                            borderWidth: 0
                        },
                        {
                            label: '已恢复',
                            data: recoveredData,
                            backgroundColor: '#52c41a',
                            borderWidth: 0
                        },
                        {
                            label: '已失效',
                            data: invalidData,
                            backgroundColor: '#8c8c8c',
                            borderWidth: 0
                        }
                    ]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    scales: {
                        x: {
                            stacked: true,
                            display: true,
                            ticks: {
                                maxTicksLimit: 10,
                                font: { size: 10 }
                            },
                            grid: { display: false }
                        },
                        y: {
                            stacked: true,
                            display: true,
                            ticks: {
                                font: { size: 10 },
                                stepSize: 2
                            },
                            grid: {
                                color: '#f0f0f0',
                                lineWidth: 1
                            }
                        }
                    },
                    plugins: {
                        legend: { display: false },
                        tooltip: {
                            mode: 'index',
                            intersect: false,
                            backgroundColor: 'rgba(0, 0, 0, 0.8)',
                            titleFont: { size: 12 },
                            bodyFont: { size: 11 }
                        }
                    },
                    interaction: {
                        mode: 'index',
                        intersect: false
                    }
                }
            });
        }

        // 表格假数据
        const tbody = document.getElementById('alarmTableBody');
        if (tbody) {
            const rows = Array.from({ length: 14 }).map((_, idx) => {
                return `
                <tr>
                    <td>process_exception_字符编码告警</td>
                    <td>2025-03-27 12:00:0${idx%10}</td>
                    <td>${12+idx}m</td>
                    <td>COUNT(process_exception_unify_query)，当前阈值 ${idx+1}</td>
                    <td>集群(103)-模拟(worldsvr)-主机(20.100.34.234)</td>
                    <td>王者荣耀世界（业务）</td>
                    <td style="color:#ff4d4f;">未恢复</td>
                </tr>`;
            }).join('');
            tbody.innerHTML = rows;
        }

        // 初始化筛选交互
        this.initAlarmFilters();
        
        // 初始化业务选择器
        this.initAlarmBusinessSelector();
        
        // 初始化Tab页切换
        this.initAlarmTabs();
        
        // 初始化搜索工具栏
        this.initAlarmSearchToolbar();
    }

    // 初始化告警筛选功能
    initAlarmFilters() {
        const filterCheckboxes = document.querySelectorAll('.alarm-sidebar input[type="checkbox"]');

        filterCheckboxes.forEach(checkbox => {
            checkbox.addEventListener('change', () => {
                const selectedFilters = this.getSelectedFilters();
                console.log('当前筛选条件:', selectedFilters);
                this.applyFilters(selectedFilters);
            });
        });
    }

    // 获取选中的筛选条件
    getSelectedFilters() {
        const filters = {
            related: [],
            level: [],
            status: [],
            notification: [],
            dataType: [],
            stage: []
        };

        const checkboxes = document.querySelectorAll('.alarm-sidebar input[type="checkbox"]:checked');
        checkboxes.forEach(checkbox => {
            const value = checkbox.value;
            if (['assigned', 'notified'].includes(value)) {
                filters.related.push(value);
            } else if (['fatal', 'warning', 'reminder'].includes(value)) {
                filters.level.push(value);
            } else if (['unrecovered', 'unrecovered-shielded', 'recovered', 'invalidated'].includes(value)) {
                filters.status.push(value);
            } else if (['wechat-work', 'wechat', 'email', 'sms', 'robot'].includes(value)) {
                filters.notification.push(value);
            } else if (['metric', 'log', 'event'].includes(value)) {
                filters.dataType.push(value);
            } else if (['notified', 'confirmed', 'shielded', 'flow-controlled'].includes(value)) {
                filters.stage.push(value);
            }
        });

        return filters;
    }

    // 应用筛选条件
    applyFilters(filters) {
        // 这里可以实现实际的筛选逻辑
        // 目前只是在控制台输出筛选条件
        const hasFilters = Object.values(filters).some(arr => arr.length > 0);

        if (hasFilters) {
            console.log('应用筛选条件:', filters);
            // 可以在这里更新表格数据、图表数据等
        } else {
            console.log('清除所有筛选条件');
        }
    }

    // 初始化告警中心业务选择器
    initAlarmBusinessSelector() {
        const dropdown = document.getElementById('alarmBusinessDropdown');
        const trigger = document.getElementById('alarmBusinessTrigger');
        const selectedText = document.getElementById('alarmSelectedBusinesses');
        const checkboxes = document.querySelectorAll('#alarmBusinessDropdown input[type="checkbox"]');

        if (!dropdown || !trigger || !selectedText) return;

        // 点击触发器显示/隐藏下拉菜单
        trigger.addEventListener('click', (e) => {
            e.stopPropagation();
            dropdown.classList.toggle('show');
        });

        // 处理复选框变化
        checkboxes.forEach(checkbox => {
            checkbox.addEventListener('change', () => {
                const allCheckbox = document.getElementById('alarm-business-all');
                const otherCheckboxes = Array.from(checkboxes).filter(cb => cb.value !== 'all');
                
                if (checkbox.value === 'all' && checkbox.checked) {
                    // 选中"全部"时，取消其他选项
                    otherCheckboxes.forEach(cb => cb.checked = false);
                    selectedText.textContent = '全部';
                } else if (checkbox.value !== 'all' && checkbox.checked) {
                    // 选中其他选项时，取消"全部"
                    allCheckbox.checked = false;
                    
                    const selectedValues = otherCheckboxes
                        .filter(cb => cb.checked)
                        .map(cb => cb.nextElementSibling.textContent);
                    
                    if (selectedValues.length === 0) {
                        allCheckbox.checked = true;
                        selectedText.textContent = '全部';
                    } else if (selectedValues.length === 1) {
                        selectedText.textContent = selectedValues[0];
                    } else {
                        selectedText.textContent = `已选择 ${selectedValues.length} 项`;
                    }
                } else {
                    // 取消选中某个选项
                    const selectedValues = otherCheckboxes.filter(cb => cb.checked);
                    
                    if (selectedValues.length === 0) {
                        allCheckbox.checked = true;
                        selectedText.textContent = '全部';
                    } else if (selectedValues.length === 1) {
                        selectedText.textContent = selectedValues[0].nextElementSibling.textContent;
                    } else {
                        selectedText.textContent = `已选择 ${selectedValues.length} 项`;
                    }
                }
            });
        });

        // 点击外部关闭下拉菜单
        document.addEventListener('click', () => {
            dropdown.classList.remove('show');
        });

        // 阻止下拉菜单内部点击事件冒泡
        dropdown.addEventListener('click', (e) => {
            e.stopPropagation();
        });
    }

    // 初始化Issues业务选择器
    initIssuesBusinessSelector() {
        const dropdown = document.getElementById('businessDropdown');
        const trigger = document.querySelector('#issuesContent .dropdown-trigger');
        const selectedText = document.getElementById('selectedBusinesses');
        const checkboxes = document.querySelectorAll('#businessDropdown input[type="checkbox"]');

        if (!dropdown || !trigger || !selectedText) return;
        
        // 初始化issue标题点击事件
        this.initIssueTitleClick();

        // 点击触发器显示/隐藏下拉菜单
        trigger.addEventListener('click', (e) => {
            e.stopPropagation();
            dropdown.classList.toggle('show');
        });

        // 处理复选框变化
        checkboxes.forEach(checkbox => {
            checkbox.addEventListener('change', () => {
                const selectedValues = Array.from(checkboxes)
                    .filter(cb => cb.checked)
                    .map(cb => cb.value);

                if (selectedValues.includes('all') || selectedValues.length === 0) {
                    // 选中"全部"或没有选中任何项
                    selectedText.textContent = '全部';
                    checkboxes.forEach(cb => cb.checked = cb.value === 'all');
                } else {
                    // 更新显示文本
                    if (selectedValues.length === 1) {
                        const label = document.querySelector(`input[value="${selectedValues[0]}"]`).nextElementSibling.textContent;
                        selectedText.textContent = label;
                    } else {
                        selectedText.textContent = `已选择 ${selectedValues.length} 项`;
                    }
                }
            });
        });

        // 点击外部关闭下拉菜单
        document.addEventListener('click', () => {
            dropdown.classList.remove('show');
        });

        // 阻止下拉菜单内部点击事件冒泡
        dropdown.addEventListener('click', (e) => {
            e.stopPropagation();
        });
    }
    
    // 初始化issue标题点击事件
    initIssueTitleClick() {
        const issueTitles = document.querySelectorAll('.issue-title.clickable');
        
        issueTitles.forEach(title => {
            title.addEventListener('click', (e) => {
                e.preventDefault();
                const issueId = title.getAttribute('data-issue-id');
                const issueText = title.textContent;
                
                console.log(`点击了issue: ${issueText} (ID: ${issueId})`);
                
                // 显示Issue详情页面
                this.showIssueDetail(issueId);
            });
        });
    }
    
    // 初始化Issue详情数据
    initIssueDetailData() {
        this.issueDetailData = {
        'issue-001': {
            title: '异常登录日志告警',
            subtitle: 'NullPointerException',
            priority: 'high',
            priorityText: '高',
            priorityDesc: '需要立即处理',
            assignee: '未指派',
            status: '待审核',
            trendData: {
                labels: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00'],
                datasets: [{
                    label: '告警次数',
                    data: [12, 19, 3, 5, 2, 3],
                    borderColor: '#ff4d4f',
                    backgroundColor: '#ff4d4f20',
                    tension: 0.1
                }]
            },
            dimensionStats: [
                { name: 'cluster', value: 85, total: 100 },
                { name: 'pod', value: 42, total: 50 },
                { name: 'container', value: 15, total: 20 }
            ],
            alertEvents: {
                earliest: [
                    { id: 'AE-001', status: '已恢复', source: 'BCS-K8S-41630', time: '2024-01-15 10:30:00', dimensions: 'cluster=BCS-K8S-41630, pod=lobby-755d985c86-tnjz4', processStatus: '已处理', content: 'NullPointerException in login service', related: 'Issue-002, Issue-003' }
                ],
                latest: [
                    { id: 'AE-002', status: '未恢复', source: 'BCS-K8S-41630', time: '2024-01-21 16:45:00', dimensions: 'cluster=BCS-K8S-41630, pod=lobby-755d985c86-tnjz4', processStatus: '处理中', content: 'NullPointerException in login service', related: 'Issue-002, Issue-003' }
                ],
                all: [
                    { id: 'AE-001', status: '已恢复', source: 'BCS-K8S-41630', time: '2024-01-15 10:30:00', dimensions: 'cluster=BCS-K8S-41630, pod=lobby-755d985c86-tnjz4', processStatus: '已处理', content: 'NullPointerException in login service', related: 'Issue-002, Issue-003' },
                    { id: 'AE-002', status: '未恢复', source: 'BCS-K8S-41630', time: '2024-01-21 16:45:00', dimensions: 'cluster=BCS-K8S-41630, pod=lobby-755d985c86-tnjz4', processStatus: '处理中', content: 'NullPointerException in login service', related: 'Issue-002, Issue-003' }
                ]
            },
            problemActivity: [
                { time: '2024-01-21 16:45:00', user: '张三', action: '创建了Issue', content: '发现登录异常' },
                { time: '2024-01-21 17:00:00', user: '李四', action: '添加了评论', content: '已确认是NullPointerException' },
                { time: '2024-01-21 17:30:00', user: '王五', action: '指派给', content: '开发团队' }
            ],
            historyIssues: [
                { id: 'ISSUE-002', title: '登录服务异常', status: '已解决', time: '2024-01-15' },
                { id: 'ISSUE-003', title: '数据库连接超时', status: '处理中', time: '2024-01-20' }
            ]
        },
        'issue-002': {
            title: 'sn.lobby服务故障引发集群告警',
            subtitle: 'ServiceUnavailableException',
            priority: 'medium',
            priorityText: '中',
            priorityDesc: '需要关注处理',
            assignee: '李四',
            status: '处理中',
            trendData: {
                labels: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00'],
                datasets: [{
                    label: '告警次数',
                    data: [8, 12, 6, 9, 4, 7],
                    borderColor: '#fa8c16',
                    backgroundColor: '#fa8c1620',
                    tension: 0.1
                }]
            },
            dimensionStats: [
                { name: 'cluster', value: 60, total: 100 },
                { name: 'pod', value: 25, total: 50 },
                { name: 'container', value: 8, total: 20 }
            ],
            alertEvents: {
                earliest: [
                    { id: 'AE-003', status: '已恢复', source: 'BCS-K8S-41631', time: '2024-01-20 14:20:00', dimensions: 'cluster=BCS-K8S-41631, pod=sn-lobby-123', processStatus: '已处理', content: 'Service unavailable in lobby service', related: 'Issue-001' }
                ],
                latest: [
                    { id: 'AE-004', status: '未恢复', source: 'BCS-K8S-41631', time: '2024-01-21 15:30:00', dimensions: 'cluster=BCS-K8S-41631, pod=sn-lobby-123', processStatus: '处理中', content: 'Service unavailable in lobby service', related: 'Issue-001' }
                ],
                all: [
                    { id: 'AE-003', status: '已恢复', source: 'BCS-K8S-41631', time: '2024-01-20 14:20:00', dimensions: 'cluster=BCS-K8S-41631, pod=sn-lobby-123', processStatus: '已处理', content: 'Service unavailable in lobby service', related: 'Issue-001' },
                    { id: 'AE-004', status: '未恢复', source: 'BCS-K8S-41631', time: '2024-01-21 15:30:00', dimensions: 'cluster=BCS-K8S-41631, pod=sn-lobby-123', processStatus: '处理中', content: 'Service unavailable in lobby service', related: 'Issue-001' }
                ]
            },
            problemActivity: [
                { time: '2024-01-21 15:30:00', user: '李四', action: '创建了Issue', content: '发现lobby服务异常' },
                { time: '2024-01-21 16:00:00', user: '张三', action: '添加了评论', content: '已确认是服务不可用' }
            ],
            historyIssues: [
                { id: 'ISSUE-001', title: '异常登录日志告警', status: '待审核', time: '2024-01-21' }
            ]
        }
    };
    }
    
    // 显示Issue详情页面
    showIssueDetail(issueId) {
        const issueDetailDrawer = document.getElementById('issueDetailDrawer');
        const issueData = this.issueDetailData[issueId];
        
        if (!issueDetailDrawer || !issueData) {
            console.error('Issue详情页面或数据不存在');
            return;
        }
        
        // 显示抽屉
        issueDetailDrawer.style.display = 'block';
        setTimeout(() => {
            issueDetailDrawer.classList.add('is-open');
        }, 10);
        
        // 填充数据
        this.renderIssueDetailHeader(issueData);
        this.renderIssueTrendChart(issueData);
        this.renderDimensionStatistics(issueData);
        this.renderAlertEventDetails(issueData, 'earliest');
        this.renderProblemActivity(issueData);
        this.renderHistoryIssues(issueData);
        
        // 绑定事件
        this.bindIssueDetailEvents(issueId);
    }
    
    // 隐藏Issue详情页面
    hideIssueDetail() {
        const issueDetailDrawer = document.getElementById('issueDetailDrawer');
        
        if (issueDetailDrawer) {
            issueDetailDrawer.classList.remove('is-open');
            setTimeout(() => {
                issueDetailDrawer.style.display = 'none';
            }, 300);
            
            // 销毁图表实例
            this.destroyIssueCharts();
        }
    }
    
    // 销毁Issue详情页面的图表
    destroyIssueCharts() {
        if (window.issueTrendChart && typeof window.issueTrendChart.destroy === 'function') {
            window.issueTrendChart.destroy();
            window.issueTrendChart = null;
        }
    }
    
    // 绑定Issue详情页面事件
    bindIssueDetailEvents(issueId) {
        // 返回按钮
        const backBtn = document.getElementById('backToIssues');
        if (backBtn) {
            backBtn.onclick = () => this.hideIssueDetail();
        }
        
        // 告警事件切换按钮
        this.initAlertEventTabs();
        
        // 趋势筛选输入框
        this.initTrendFilter();
        
        // 评论输入框
        this.initCommentInput();
        
        // 标记已解决按钮
        const markResolvedBtn = document.getElementById('markResolvedBtn');
        if (markResolvedBtn) {
            markResolvedBtn.onclick = () => {
                alert('Issue已标记为已解决');
                this.hideIssueDetail();
            };
        }
    }
    
    // 渲染Issue详情头部
    renderIssueDetailHeader(issueData) {
        const titleElement = document.getElementById('issueDetailTitle');
        const subtitleElement = document.getElementById('issueDetailSubtitle');
        
        if (titleElement) titleElement.textContent = issueData.title;
        if (subtitleElement) subtitleElement.textContent = issueData.subtitle;
    }
    
    // 渲染趋势图表
    renderIssueTrendChart(issueData) {
        const ctx = document.getElementById('issueTrendChart');
        if (!ctx) return;
        
        // 销毁已存在的图表
        if (window.issueTrendChart && typeof window.issueTrendChart.destroy === 'function') {
            window.issueTrendChart.destroy();
        }
        
        window.issueTrendChart = new Chart(ctx, {
            type: 'line',
            data: issueData.trendData,
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true
                    }
                },
                plugins: {
                    legend: {
                        display: false
                    }
                }
            }
        });
    }
    
    // 渲染维度统计
    renderDimensionStatistics(issueData) {
        const container = document.getElementById('dimensionStats');
        if (!container) return;
        
        container.innerHTML = issueData.dimensionStats.map(stat => `
            <div class="dimension-stat-item">
                <div class="dimension-stat-header">
                    <span class="dimension-name">${stat.name}</span>
                    <span class="dimension-value">${stat.value}/${stat.total}</span>
                </div>
                <div class="dimension-progress">
                    <div class="dimension-progress-bar" style="width: ${(stat.value / stat.total) * 100}%"></div>
                </div>
            </div>
        `).join('');
    }
    
    // 渲染告警事件详情
    renderAlertEventDetails(issueData, filterType) {
        const container = document.getElementById('alertEventDetails');
        if (!container) return;
        
        const events = issueData.alertEvents[filterType] || [];
        container.innerHTML = events.map(event => `
            <div class="alert-event-item">
                <div class="alert-event-header">
                    <span class="alert-event-id">${event.id}</span>
                    <span class="alert-event-status ${event.status === '已恢复' ? 'recovered' : 'unrecovered'}">${event.status}</span>
                </div>
                <div class="alert-event-content">
                    <div class="alert-event-row">
                        <span class="alert-event-label">来源:</span>
                        <span class="alert-event-value">${event.source}</span>
                    </div>
                    <div class="alert-event-row">
                        <span class="alert-event-label">时间:</span>
                        <span class="alert-event-value">${event.time}</span>
                    </div>
                    <div class="alert-event-row">
                        <span class="alert-event-label">维度信息:</span>
                        <span class="alert-event-value">${event.dimensions}</span>
                    </div>
                    <div class="alert-event-row">
                        <span class="alert-event-label">处理状态:</span>
                        <span class="alert-event-value">${event.processStatus}</span>
                    </div>
                    <div class="alert-event-row">
                        <span class="alert-event-label">告警内容:</span>
                        <span class="alert-event-value">${event.content}</span>
                    </div>
                    <div class="alert-event-row">
                        <span class="alert-event-label">关联信息:</span>
                        <span class="alert-event-value">${event.related}</span>
                    </div>
                </div>
            </div>
        `).join('');
    }
    
    // 渲染问题活动
    renderProblemActivity(issueData) {
        const container = document.getElementById('problemActivity');
        if (!container) return;
        
        container.innerHTML = issueData.problemActivity.map(activity => `
            <div class="activity-item">
                <div class="activity-time">${activity.time}</div>
                <div class="activity-content">
                    <span class="activity-user">${activity.user}</span>
                    <span class="activity-action">${activity.action}</span>
                    <span class="activity-detail">${activity.content}</span>
                </div>
            </div>
        `).join('');
    }
    
    // 渲染历史Issue
    renderHistoryIssues(issueData) {
        const container = document.getElementById('historyIssues');
        if (!container) return;
        
        container.innerHTML = issueData.historyIssues.map(issue => `
            <div class="history-issue-item">
                <div class="history-issue-header">
                    <span class="history-issue-id">${issue.id}</span>
                    <span class="history-issue-status ${issue.status}">${issue.status}</span>
                </div>
                <div class="history-issue-title">${issue.title}</div>
                <div class="history-issue-time">${issue.time}</div>
            </div>
        `).join('');
    }
    
    // 初始化告警事件切换按钮
    initAlertEventTabs() {
        const tabs = document.querySelectorAll('.alert-event-tab');
        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                // 移除所有active类
                tabs.forEach(t => t.classList.remove('active'));
                // 添加active类到当前按钮
                tab.classList.add('active');
                
                // 获取当前Issue数据并重新渲染
                const activeIssue = document.querySelector('.issue-title.clickable[data-issue-id]');
                if (activeIssue) {
                    const issueId = activeIssue.getAttribute('data-issue-id');
                    const issueData = this.issueDetailData[issueId];
                    if (issueData) {
                        const tabType = tab.getAttribute('data-tab');
                        this.renderAlertEventDetails(issueData, tabType);
                    }
                }
            });
        });
    }
    
    // 初始化趋势筛选
    initTrendFilter() {
        const filterInput = document.getElementById('trendFilterInput');
        if (filterInput) {
            filterInput.addEventListener('input', (e) => {
                console.log('趋势筛选:', e.target.value);
                // 这里可以实现筛选逻辑
            });
        }
    }
    
    // 初始化评论输入
    initCommentInput() {
        const commentInput = document.getElementById('commentInput');
        const submitBtn = document.querySelector('.comment-submit-btn');
        
        if (commentInput && submitBtn) {
            submitBtn.addEventListener('click', () => {
                const comment = commentInput.value.trim();
                if (comment) {
                    console.log('添加评论:', comment);
                    // 这里可以实现评论提交逻辑
                    commentInput.value = '';
                    alert('评论已提交');
                }
            });
        }
    }

    // 初始化我的收藏页面
    initFavoritesPage() {
        const favoriteItems = document.querySelectorAll('.favorite-item');

        favoriteItems.forEach(item => {
            const itemName = item.querySelector('.item-name');
            const starIcon = item.querySelector('.star-icon');

            // 点击收藏项名称
            itemName.addEventListener('click', (e) => {
                e.stopPropagation();
                console.log('导航到:', itemName.textContent);
                // 这里可以添加实际的导航逻辑
            });

            // 点击星标图标取消收藏
            starIcon.addEventListener('click', (e) => {
                e.stopPropagation();
                console.log('取消收藏:', itemName.textContent);
                // 这里可以添加取消收藏的逻辑
                item.remove(); // 简单示例：直接移除元素
            });
        });
    }

    // 初始化告警中心Tab页切换
    initAlarmTabs() {
        const tabItems = document.querySelectorAll('.tab-item');
        
        tabItems.forEach(tab => {
            tab.addEventListener('click', () => {
                // 移除所有tab的active状态
                tabItems.forEach(t => t.classList.remove('active'));
                
                // 添加当前tab的active状态
                tab.classList.add('active');
                
                // 获取tab类型
                const tabType = tab.getAttribute('data-tab');
                console.log('切换到Tab:', tabType);
                
                // 这里可以根据tab类型切换内容
                this.switchAlarmTabContent(tabType);
            });
        });
    }

    // 切换告警中心Tab内容
    switchAlarmTabContent(tabType) {
        const alarmSidebar = document.querySelector('.alarm-sidebar');
        const alarmMainContent = document.querySelector('.alarm-main-content');
        
        switch(tabType) {
            case 'alarm':
                // 显示告警内容（当前内容）
                if (alarmSidebar) alarmSidebar.style.display = 'block';
                if (alarmMainContent) alarmMainContent.style.display = 'block';
                break;
            case 'fault':
                // 显示故障内容（暂时为空）
                if (alarmSidebar) alarmSidebar.style.display = 'none';
                if (alarmMainContent) alarmMainContent.style.display = 'block';
                this.showFaultContent();
                break;
            case 'record':
                // 显示处理记录内容（暂时为空）
                if (alarmSidebar) alarmSidebar.style.display = 'none';
                if (alarmMainContent) alarmMainContent.style.display = 'block';
                this.showRecordContent();
                break;
        }
    }

    // 显示故障内容
    showFaultContent() {
        const alarmMainContent = document.querySelector('.alarm-main-content');
        if (!alarmMainContent) return;
        
        // 暂时显示占位内容
        alarmMainContent.innerHTML = `
            <div style="padding: 40px; text-align: center; color: #999;">
                <h3>故障页面</h3>
                <p>故障相关内容正在开发中...</p>
            </div>
        `;
    }

    // 显示处理记录内容
    showRecordContent() {
        const alarmMainContent = document.querySelector('.alarm-main-content');
        if (!alarmMainContent) return;
        
        // 暂时显示占位内容
        alarmMainContent.innerHTML = `
            <div style="padding: 40px; text-align: center; color: #999;">
                <h3>处理记录页面</h3>
                <p>处理记录相关内容正在开发中...</p>
            </div>
        `;
    }

    // 初始化告警中心搜索工具栏
    initAlarmSearchToolbar() {
        // 搜索框快捷键支持
        const searchInput = document.querySelector('.alarm-search-toolbar .search-input');
        if (searchInput) {
            // 监听键盘事件
            document.addEventListener('keydown', (e) => {
                // 按 "/" 键聚焦到搜索框
                if (e.key === '/' && !e.ctrlKey && !e.altKey) {
                    const activeElement = document.activeElement;
                    // 如果当前焦点不在输入框内，则聚焦到搜索框
                    if (activeElement.tagName !== 'INPUT' && activeElement.tagName !== 'TEXTAREA') {
                        e.preventDefault();
                        searchInput.focus();
                    }
                }
            });

            // 搜索框回车事件
            searchInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    console.log('搜索:', searchInput.value);
                    // 这里可以添加实际的搜索逻辑
                }
            });
        }

        // 添加条件按钮
        const addConditionBtn = document.querySelector('.add-condition-btn');
        if (addConditionBtn) {
            addConditionBtn.addEventListener('click', () => {
                console.log('添加条件');
                // 这里可以添加显示条件选择器的逻辑
            });
        }

        // 搜索按钮
        const searchBtn = document.querySelector('.search-btn');
        if (searchBtn) {
            searchBtn.addEventListener('click', () => {
                const searchValue = searchInput ? searchInput.value : '';
                console.log('执行搜索:', searchValue);
                // 这里可以添加实际的搜索逻辑
            });
        }

        // 时间导航按钮
        const timeNavBtns = document.querySelectorAll('.time-nav-btn');
        timeNavBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const direction = btn.textContent.trim();
                console.log('时间导航:', direction);
                // 这里可以添加时间切换逻辑
            });
        });

        // 刷新按钮
        const refreshBtn = document.querySelector('.refresh-btn');
        if (refreshBtn) {
            refreshBtn.addEventListener('click', () => {
                console.log('刷新数据');
                // 这里可以添加刷新逻辑
            });
        }

        // 筛选图标
        const filterIcon = document.querySelector('.filter-icon');
        if (filterIcon) {
            filterIcon.addEventListener('click', () => {
                console.log('打开筛选面板');
                // 这里可以添加显示/隐藏筛选面板的逻辑
            });
        }

        // 收藏图标
        const starIcon = document.querySelector('.star-icon');
        if (starIcon) {
            starIcon.addEventListener('click', () => {
                console.log('添加到收藏');
                // 这里可以添加收藏逻辑
            });
        }
    }

    // 业务诊断相关方法
    initBusinessDiagnosis() {
        // 绑定业务评分点击事件
        const healthScoreItems = document.querySelectorAll('.health-score-item');
        healthScoreItems.forEach(item => {
            item.addEventListener('click', (e) => {
                const businessName = item.getAttribute('data-business');
                this.showBusinessDiagnosisDetail(businessName);
            });
        });

        // 绑定返回按钮事件
        const backBtn = document.getElementById('backToHomepage');
        if (backBtn) {
            backBtn.addEventListener('click', () => {
                this.hideBusinessDiagnosisDetail();
            });
        }
    }

    // 显示业务诊断详情
    showBusinessDiagnosisDetail(businessName) {
        // 隐藏所有其他页面内容
        const homepageContent = document.getElementById('homepageContent');
        const issuesContent = document.getElementById('issuesContent');
        const alarmCenterContent = document.getElementById('alarmCenterContent');
        const favoritesContent = document.getElementById('favoritesContent');
        const dashboardSidebar = document.getElementById('dashboardSidebar');
        const dashboardContent = document.getElementById('dashboardContent');
        const diagnosisDetail = document.getElementById('businessDiagnosisDetail');
        
        // 隐藏所有其他内容
        if (homepageContent) homepageContent.style.display = 'none';
        if (issuesContent) issuesContent.style.display = 'none';
        if (alarmCenterContent) alarmCenterContent.style.display = 'none';
        if (favoritesContent) favoritesContent.style.display = 'none';
        if (dashboardSidebar) dashboardSidebar.style.display = 'none';
        if (dashboardContent) dashboardContent.style.display = 'none';
        
        // 显示业务诊断详情
        if (diagnosisDetail) {
            diagnosisDetail.style.display = 'block';
            this.renderBusinessDiagnosisDetail(businessName);
        }
    }

    // 隐藏业务诊断详情
    hideBusinessDiagnosisDetail() {
        const diagnosisDetail = document.getElementById('businessDiagnosisDetail');
        
        // 隐藏业务诊断详情
        if (diagnosisDetail) diagnosisDetail.style.display = 'none';
        
        // 根据当前菜单显示对应内容
        this.updatePageContent(this.currentMenu);
    }

    // 渲染业务诊断详情
    renderBusinessDiagnosisDetail(businessName) {
        const businessData = this.businessDiagnosisData[businessName];
        if (!businessData) return;

        // 渲染业务总览
        this.renderBusinessOverview(businessData);
        
        // 渲染维度评分卡片
        this.renderDimensionCards(businessData);
        
        // 渲染数据接入指引
        this.renderDataIntegrationGuide(businessData);
        
        // 渲染右侧默认总结
        this.renderDefaultSummary(businessData);
    }

    // 渲染业务总览
    renderBusinessOverview(businessData) {
        const overviewContainer = document.getElementById('businessOverview');
        if (!overviewContainer) return;

        const statusInfo = this.healthScoreAlgorithm.getStatus(businessData.healthScore);
        
        overviewContainer.innerHTML = `
            <div class="business-overview-header">
                <h3 class="business-name">${businessData.name}</h3>
                <div class="overall-score">
                    <div class="score-circle" style="background: conic-gradient(${statusInfo.color} 0deg ${businessData.healthScore * 3.6}deg, #f0f0f0 ${businessData.healthScore * 3.6}deg 360deg);">
                        <div class="score-inner">
                            <span class="score-value">${businessData.healthScore}</span>
                            <span class="score-label">${statusInfo.status}</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    // 渲染维度评分卡片
    renderDimensionCards(businessData) {
        const cardsContainer = document.getElementById('dimensionCards');
        if (!cardsContainer) return;

        const dimensions = [
            { key: 'serviceQuality', name: '服务质量', color: '#52c41a' },
            { key: 'alertQuality', name: '告警质量', color: '#1890ff' },
            { key: 'strategyCoverage', name: '策略覆盖度', color: '#fa8c16' },
            { key: 'dataCoverage', name: '数据覆盖度', color: '#f5222d' }
        ];

        cardsContainer.innerHTML = dimensions.map(dim => {
            const score = businessData.dimensions[dim.key];
            const statusInfo = this.healthScoreAlgorithm.getStatus(score);
            
            return `
                <div class="dimension-card" data-metric="${dim.name}" onclick="app.showMetricDetail('${dim.name}', app.businessDiagnosisData['${businessData.name}'])">
                    <div class="dimension-info">i</div>
                    <div class="score-circle" style="background: conic-gradient(${dim.color} 0deg ${score * 3.6}deg, #f0f0f0 ${score * 3.6}deg 360deg);">
                        <div class="score-inner">
                            <span class="score-value">${score}</span>
                        </div>
                    </div>
                    <div class="dimension-title">${dim.name}</div>
                </div>
            `;
        }).join('');
    }

    // 渲染数据接入指引
    renderDataIntegrationGuide(businessData) {
        const guideContainer = document.getElementById('dataIntegrationGuide');
        if (!guideContainer) return;

        const dataTypes = [
            { key: 'hostData', name: '主机数据' },
            { key: 'containerData', name: '容器数据' },
            { key: 'logData', name: '日志数据' },
            { key: 'metricData', name: '指标数据' },
            { key: 'eventData', name: '事件数据' },
            { key: 'traceData', name: 'trace数据' },
            { key: 'profilingData', name: 'profiling数据' }
        ];

        const dataItems = dataTypes.map(dataType => {
            const data = businessData.dataIntegration[dataType.key];
            let statusHtml = '';
            
            if (data.status === 'complete') {
                statusHtml = `<span class="status-complete">✓ ${data.count}</span>`;
            } else if (data.status === 'partial') {
                statusHtml = `<span class="status-partial">${data.count}</span>`;
            } else {
                statusHtml = `<span class="status-guide">${data.text}</span>`;
            }

            return `
                <div class="data-item">
                    <span class="data-item-name">${dataType.name}</span>
                    <div class="data-item-status">
                        ${statusHtml}
                    </div>
                </div>
            `;
        }).join('');

        guideContainer.innerHTML = `
            <div class="guide-header">
                <h4 class="guide-title">数据接入状态</h4>
                <button class="manage-btn">管理</button>
            </div>
            <div class="data-items">
                ${dataItems}
            </div>
        `;
    }

    // 渲染右侧默认总结
    renderDefaultSummary(businessData) {
        const summaryContainer = document.getElementById('defaultSummary');
        const metricDetail = document.getElementById('metricDetail');
        
        if (summaryContainer) {
            summaryContainer.style.display = 'block';
        }
        if (metricDetail) {
            metricDetail.style.display = 'none';
        }
        
        if (!summaryContainer) return;

        const statusInfo = this.healthScoreAlgorithm.getStatus(businessData.healthScore);
        
        summaryContainer.innerHTML = `
            <div class="summary-header">
                <h3 class="summary-title">${businessData.name} - 业务健康度总结</h3>
                <div class="overall-status">
                    <span class="status-badge" style="background: ${statusInfo.color}; color: white; padding: 4px 12px; border-radius: 16px; font-size: 14px;">
                        ${statusInfo.status}
                    </span>
                </div>
            </div>
            
            <div class="summary-content">
                <div class="health-score-display">
                    <div class="score-circle-large" style="background: conic-gradient(${statusInfo.color} 0deg ${businessData.healthScore * 3.6}deg, #f0f0f0 ${businessData.healthScore * 3.6}deg 360deg);">
                        <div class="score-inner-large">
                            <span class="score-value-large">${businessData.healthScore}</span>
                            <span class="score-label-large">健康度</span>
                        </div>
                    </div>
                </div>
                
                <div class="summary-text">
                    <h4>当前状态分析</h4>
                    <p>${businessData.name}的整体健康度为 <strong>${businessData.healthScore}分</strong>，状态为 <strong>${statusInfo.status}</strong>。</p>
                    
                    <h4>AI诊断建议</h4>
                    <ul class="ai-suggestions">
                        ${businessData.aiSuggestions.map(suggestion => `<li>${suggestion}</li>`).join('')}
                    </ul>
                    
                    <h4>关键指标概览</h4>
                    <div class="metrics-overview">
                        <div class="metric-item">
                            <span class="metric-name">服务质量</span>
                            <span class="metric-score" style="color: ${businessData.dimensions.serviceQuality >= 80 ? '#52c41a' : businessData.dimensions.serviceQuality >= 60 ? '#fa8c16' : '#f5222d'}">
                                ${businessData.dimensions.serviceQuality}分
                            </span>
                        </div>
                        <div class="metric-item">
                            <span class="metric-name">告警质量</span>
                            <span class="metric-score" style="color: ${businessData.dimensions.alertQuality >= 80 ? '#52c41a' : businessData.dimensions.alertQuality >= 60 ? '#fa8c16' : '#f5222d'}">
                                ${businessData.dimensions.alertQuality}分
                            </span>
                        </div>
                        <div class="metric-item">
                            <span class="metric-name">策略覆盖度</span>
                            <span class="metric-score" style="color: ${businessData.dimensions.strategyCoverage >= 80 ? '#52c41a' : businessData.dimensions.strategyCoverage >= 60 ? '#fa8c16' : '#f5222d'}">
                                ${businessData.dimensions.strategyCoverage}分
                            </span>
                        </div>
                        <div class="metric-item">
                            <span class="metric-name">数据覆盖度</span>
                            <span class="metric-score" style="color: ${businessData.dimensions.dataCoverage >= 80 ? '#52c41a' : businessData.dimensions.dataCoverage >= 60 ? '#fa8c16' : '#f5222d'}">
                                ${businessData.dimensions.dataCoverage}分
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    // 显示指标详情
    showMetricDetail(metricName, businessData) {
        const defaultSummary = document.getElementById('defaultSummary');
        const metricDetail = document.getElementById('metricDetail');
        
        if (defaultSummary) defaultSummary.style.display = 'none';
        if (metricDetail) {
            metricDetail.style.display = 'block';
            this.renderMetricDetail(metricName, businessData);
        }
    }

    // 渲染指标详情
    renderMetricDetail(metricName, businessData) {
        const detailContainer = document.getElementById('metricDetail');
        if (!detailContainer) return;

        const metricData = {
            '服务质量': {
                key: 'serviceQuality',
                description: '基于服务可用性、响应时间、错误率等指标综合评估',
                details: [
                    '服务可用性: 99.9%',
                    '平均响应时间: 120ms',
                    '错误率: 0.1%',
                    '吞吐量: 1000 QPS'
                ],
                recommendations: [
                    '继续保持当前服务稳定性',
                    '可考虑增加更多监控维度',
                    '建议设置SLO目标'
                ]
            },
            '告警质量': {
                key: 'alertQuality',
                description: '基于告警及时性、准确性、处理效率等指标评估',
                details: [
                    '告警及时性: 95%',
                    '误报率: 5%',
                    '平均处理时间: 15分钟',
                    '告警覆盖率: 90%'
                ],
                recommendations: [
                    '优化告警规则，减少误报',
                    '提升告警处理效率',
                    '完善告警升级机制'
                ]
            },
            '策略覆盖度': {
                key: 'strategyCoverage',
                description: '监控策略的覆盖范围和完整性',
                details: [
                    '核心业务覆盖: 100%',
                    '基础设施覆盖: 85%',
                    '应用层覆盖: 90%',
                    '告警策略数量: 25个'
                ],
                recommendations: [
                    '完善基础设施监控策略',
                    '增加应用层监控维度',
                    '优化告警策略配置'
                ]
            },
            '数据覆盖度': {
                key: 'dataCoverage',
                description: '各类监控数据的接入完整性和质量',
                details: [
                    '指标数据: 85%',
                    '日志数据: 60%',
                    '链路数据: 40%',
                    '事件数据: 30%'
                ],
                recommendations: [
                    '优先接入日志数据',
                    '完善链路追踪',
                    '增加事件监控'
                ]
            }
        };

        const metric = metricData[metricName];
        if (!metric) return;

        const score = businessData.dimensions[metric.key];
        const statusInfo = this.healthScoreAlgorithm.getStatus(score);

        detailContainer.innerHTML = `
            <div class="metric-detail-header">
                <button class="back-to-summary-btn" onclick="this.showDefaultSummary()">← 返回总结</button>
                <h3 class="metric-title">${metricName} - 详细分析</h3>
            </div>
            
            <div class="metric-detail-content">
                <div class="metric-score-section">
                    <div class="metric-score-circle" style="background: conic-gradient(${statusInfo.color} 0deg ${score * 3.6}deg, #f0f0f0 ${score * 3.6}deg 360deg);">
                        <div class="metric-score-inner">
                            <span class="metric-score-value">${score}</span>
                            <span class="metric-score-label">${statusInfo.status}</span>
                        </div>
                    </div>
                    <div class="metric-description">
                        <p>${metric.description}</p>
                    </div>
                </div>
                
                <div class="metric-details">
                    <h4>具体指标</h4>
                    <ul class="detail-list">
                        ${metric.details.map(detail => `<li>${detail}</li>`).join('')}
                    </ul>
                </div>
                
                <div class="metric-recommendations">
                    <h4>优化建议</h4>
                    <ul class="recommendation-list">
                        ${metric.recommendations.map(rec => `<li>${rec}</li>`).join('')}
                    </ul>
                </div>
            </div>
        `;
    }

    // 显示默认总结
    showDefaultSummary() {
        const defaultSummary = document.getElementById('defaultSummary');
        const metricDetail = document.getElementById('metricDetail');
        
        if (defaultSummary) defaultSummary.style.display = 'block';
        if (metricDetail) metricDetail.style.display = 'none';
    }
    
    
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', () => {
    window.app = new BlueWhalePlatform();
    app.initBusinessDiagnosis();
});

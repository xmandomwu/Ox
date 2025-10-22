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
        
        // 定义每个菜单的面包屑路径
        this.menuBreadcrumbs = {
            '项目': ['项目'],
            '首页': ['首页'],
            '告警中心': ['告警中心'],
            'Issues': ['Issues'],
            '我的收藏': ['我的收藏'],
            '仪表盘': ['项目', '仪表盘'],
            '监控告警': ['项目', '监控告警'],
            '监控配置': ['项目', '监控告警', '监控配置'],
            '告警处理': ['项目', '监控告警', '告警处理'],
            '订阅': ['项目', '监控告警', '订阅'],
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
            'APM配置': ['项目', '应用性能监控', 'APM配置'],
            'APM监控': ['项目', '应用性能监控', 'APM监控'],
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
            '监控告警': ['监控配置', '告警处理', '告警中心', '订阅'],
            '前端性能监控': ['综合拨测', '客户端监控', 'web端监控'],
            '应用性能监控': ['APM配置', 'APM监控'],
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
        
        // 隐藏所有特殊内容
        if (issuesContent) {
            issuesContent.style.display = 'none';
        }
        if (homepageContent) {
            homepageContent.style.display = 'none';
        }
        
        // 根据菜单名称显示对应内容
        if (menuName === 'Issues') {
            if (issuesContent) {
                issuesContent.style.display = 'block';
            }
        } else if (menuName === '首页') {
            if (homepageContent) {
                homepageContent.style.display = 'block';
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
        
        console.log(`选择三级菜单: ${menuName}`);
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
                    <div class="dropdown-option" data-menu="监控告警">监控告警</div>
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
    
    
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', () => {
    new BlueWhalePlatform();
});

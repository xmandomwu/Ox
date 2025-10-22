// 蓝鲸观测平台交互逻辑

class BlueWhalePlatform {
    constructor() {
        this.currentMenu = '指标';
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
            '首页': ['首页'],
            '仪表盘': ['仪表盘'],
            '监控告警': ['监控告警'],
            '监控配置': ['监控告警', '监控配置'],
            '告警处理': ['监控告警', '告警处理'],
            '告警中心': ['监控告警', '告警中心'],
            '订阅': ['监控告警', '订阅'],
            'Issues': ['Issues'],
            '我的收藏': ['我的收藏'],
            '数据探索': ['数据探索'],
            '指标': ['数据探索', '指标'],
            '日志': ['数据探索', '日志'],
            '事件': ['数据探索', '事件'],
            '调用链': ['数据探索', '调用链'],
            'Profiling': ['数据探索', 'Profiling'],
            '告警': ['数据探索', '告警'],
            '前端性能监控': ['前端性能监控'],
            '综合拨测': ['前端性能监控', '综合拨测'],
            '客户端监控': ['前端性能监控', '客户端监控'],
            'web端监控': ['前端性能监控', 'web端监控'],
            '应用性能监控': ['应用性能监控'],
            'APM配置': ['应用性能监控', 'APM配置'],
            'APM监控': ['应用性能监控', 'APM监控'],
            '自定义监控': ['自定义监控'],
            '自定义指标': ['自定义监控', '自定义指标'],
            '自定义事件': ['自定义监控', '自定义事件'],
            '腾讯云监控': ['自定义监控', '腾讯云监控'],
            'UE进程监控': ['自定义监控', 'UE进程监控'],
            '基础监控': ['基础监控'],
            '主机监控': ['基础监控', '主机监控'],
            '容器监控': ['基础监控', '容器监控'],
            '数据接入': ['数据接入'],
            '指标数据': ['数据接入', '指标数据'],
            '日志数据': ['数据接入', '日志数据'],
            '事件数据': ['数据接入', '事件数据'],
            '调用链数据': ['数据接入', '调用链数据'],
            'Profiling数据': ['数据接入', 'Profiling数据'],
            'eBPF采集': ['数据接入', 'eBPF采集'],
            '导入导出': ['数据接入', '导入导出']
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
    }
    
    bindEvents() {
        // 业务切换
        this.bindBusinessSelector();
        
        // 导航菜单点击
        this.bindNavigationMenu();
        
        // 面包屑点击
        this.bindBreadcrumb();
        
        // 业务切换下拉
        this.bindBusinessSwitcher();
        
        // 首页固定按钮
        this.bindPinButton();
        
        // 侧边栏鼠标事件
        this.bindSidebarEvents();
        
        // 收起状态下的hover交互
        this.bindCollapsedHoverEvents();
        
        
        
    }
    
    // 业务切换器事件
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
        // 使用事件委托，绑定到侧边栏容器上
        const sidebar = document.getElementById('sidebar');
        
        // 一级菜单点击
        sidebar.addEventListener('click', (e) => {
            const navLink = e.target.closest('.nav-link[data-menu]');
            if (navLink) {
                e.preventDefault();
                const menuName = navLink.getAttribute('data-menu');
                const sidebarElement = document.getElementById('sidebar');
                
                console.log('一级菜单点击:', menuName);
                
                // 如果侧边栏是收起状态，点击任何菜单都先展开侧边栏
                if (sidebarElement.classList.contains('collapsed')) {
                    this.expandSidebar();
                    return; // 展开后不执行其他逻辑，让用户再次点击
                }
                
                if (navLink.closest('.has-submenu')) {
                    this.toggleSubmenu(navLink);
                } else {
                    this.selectMenu(menuName);
                }
            }
        });
        
        // 二级菜单点击
        sidebar.addEventListener('click', (e) => {
            const submenuLink = e.target.closest('.submenu-link');
            if (submenuLink) {
                e.preventDefault();
                const menuName = submenuLink.getAttribute('data-menu');
                console.log('二级菜单点击:', menuName);
                
                this.selectMenu(menuName);
                
                // 点击二级菜单后，一级菜单自动收起
                const parentItem = submenuLink.closest('.has-submenu');
                this.collapseSubmenu(parentItem);
                
                // 点击二级菜单后，整个左侧菜单栏自动收起
                console.log('收起侧边栏...');
                this.collapseSidebar();
            }
        });
        
        // 三级菜单点击
        sidebar.addEventListener('click', (e) => {
            const thirdLevelLink = e.target.closest('.third-level-link');
            if (thirdLevelLink) {
                e.preventDefault();
                const menuName = thirdLevelLink.getAttribute('data-menu');
                this.selectThirdLevelMenu(menuName);
            }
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
    
    // 业务切换下拉事件
    bindBusinessSwitcher() {
        const businessSwitcher = document.getElementById('businessSwitcher');
        businessSwitcher.addEventListener('change', (e) => {
            const business = e.target.value;
            this.switchBusiness(business);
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
        document.getElementById('businessSwitcher').value = business;
        
        // 更新三级菜单
        this.updateThirdLevelMenu();
        
        // 如果是监控告警菜单，显示业务切换列表
        if (this.currentMenu === '监控告警') {
            this.showBusinessSwitcher();
        }
        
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
        console.log('selectMenu called with:', menuName);
        this.currentMenu = menuName;
        
        // 更新菜单激活状态
        this.updateMenuActiveState(menuName);
        
        // 更新面包屑
        this.updateBreadcrumb(menuName);
        
        // 更新页面标题
        document.getElementById('currentPageTitle').textContent = menuName;
        
        // 更新三级菜单面板
        this.updateThirdLevelMenu();
        
        // 更新内容区域
        console.log('即将调用updateContentArea...');
        this.updateContentArea(menuName);
        
        // 根据菜单类型显示不同的功能
        if (menuName === '监控告警') {
            this.showBusinessSwitcher();
        } else {
            this.hideBusinessSwitcher();
        }
        
        console.log(`选择菜单: ${menuName}`);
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
                // 一级菜单选项（包含所有一级菜单）
                dropdownOptions = `
                    <div class="dropdown-option" data-menu="首页">首页</div>
                    <div class="dropdown-option" data-menu="仪表盘">仪表盘</div>
                    <div class="dropdown-option" data-menu="监控告警">监控告警</div>
                    <div class="dropdown-option" data-menu="我的收藏">我的收藏</div>
                    <div class="dropdown-option" data-menu="数据探索">数据探索</div>
                    <div class="dropdown-option" data-menu="前端性能监控">前端性能监控</div>
                    <div class="dropdown-option" data-menu="应用性能监控">应用性能监控</div>
                    <div class="dropdown-option" data-menu="自定义监控">自定义监控</div>
                    <div class="dropdown-option" data-menu="基础监控">基础监控</div>
                    <div class="dropdown-option" data-menu="数据接入">数据接入</div>
                `;
            } else if (level === 2) {
                // 二级菜单选项
                const parentMenu = breadcrumbPath[0];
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
    
    // 显示业务切换器
    showBusinessSwitcher() {
        const businessSwitcher = document.querySelector('.business-switcher');
        businessSwitcher.style.display = 'block';
    }
    
    // 隐藏业务切换器
    hideBusinessSwitcher() {
        const businessSwitcher = document.querySelector('.business-switcher');
        businessSwitcher.style.display = 'none';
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
        console.log('侧边栏已收起');
    }
    
    // 展开侧边栏
    expandSidebar() {
        const sidebar = document.getElementById('sidebar');
        sidebar.classList.remove('collapsed');
        console.log('侧边栏已展开');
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
    
    // 切换侧边栏固定状态
    togglePinSidebar() {
        this.isSidebarPinned = !this.isSidebarPinned;
        const pinIcon = document.querySelector('.pin-icon');
        
        if (this.isSidebarPinned) {
            pinIcon.textContent = '📍';
            pinIcon.style.color = '#1890ff';
        } else {
            pinIcon.textContent = '📌';
            pinIcon.style.color = '';
        }
        
        console.log(`侧边栏固定状态: ${this.isSidebarPinned ? '已固定' : '未固定'}`);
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
    
    // 更新内容区域
    updateContentArea(menuName) {
        const contentArea = document.getElementById('contentArea');
        console.log('updateContentArea called with menuName:', menuName);
        
        // 根据菜单名称显示不同内容
        let content = '';
        
        if (menuName === 'Issues') {
            console.log('Loading Issues content...');
            content = this.getIssuesContent();
            // 如果是Issues页面，绑定相关事件
            setTimeout(() => {
                this.bindIssuesEvents();
            }, 100);
        } else {
            console.log('Loading empty content for:', menuName);
            // 其他菜单显示空内容
            content = '';
        }
        
        contentArea.innerHTML = content;
        console.log('Content updated, contentArea.innerHTML length:', contentArea.innerHTML.length);
    }
    
    // 获取Issues页面内容
    getIssuesContent() {
        return `
            <div class="issues-container">
                <div class="issues-header">
                    <div class="issues-actions">
                        <button class="btn btn-primary">新建问题</button>
                        <button class="btn btn-secondary">导出</button>
                    </div>
                </div>
                
                <div class="issues-filters">
                    <div class="filter-group">
                        <label>状态：</label>
                        <select class="filter-select">
                            <option value="">全部</option>
                            <option value="pending">待审核</option>
                            <option value="resolved">已解决</option>
                            <option value="closed">已关闭</option>
                        </select>
                    </div>
                    <div class="filter-group">
                        <label>优先级：</label>
                        <select class="filter-select">
                            <option value="">全部</option>
                            <option value="high">高</option>
                            <option value="medium">中</option>
                            <option value="low">低</option>
                        </select>
                    </div>
                    <div class="filter-group">
                        <label>负责人：</label>
                        <select class="filter-select">
                            <option value="">全部</option>
                            <option value="unassigned">未指派</option>
                            <option value="assigned">已指派</option>
                        </select>
                    </div>
                </div>
                
                <div class="issues-table-container">
                    <table class="issues-table">
                        <thead>
                            <tr>
                                <th>Issue</th>
                                <th>标签</th>
                                <th>最后出现时间</th>
                                <th>最早发生时间</th>
                                <th>趋势</th>
                                <th>影响范围</th>
                                <th>优先级</th>
                                <th>状态</th>
                                <th>负责人</th>
                                <th>操作</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td class="issue-cell">
                                    <div class="issue-title">异常登录日志告警</div>
                                    <div class="issue-subtitle">NullPointerException</div>
                                    <div class="issue-meta">
                                        <span class="issue-type new-issue">新问题</span>
                                        <span class="issue-events">告警事件: 124</span>
                                    </div>
                                </td>
                                <td class="tags-cell">
                                    <span class="tag tag-test">测试环境</span>
                                    <span class="tag tag-bcs">BCS</span>
                                </td>
                                <td class="time-cell">15s ago</td>
                                <td class="time-cell">8 mo</td>
                                <td class="trend-cell">
                                    <div class="trend-chart">
                                        <div class="trend-bar" style="height: 20%"></div>
                                        <div class="trend-bar" style="height: 40%"></div>
                                        <div class="trend-bar" style="height: 60%"></div>
                                        <div class="trend-bar" style="height: 80%"></div>
                                        <div class="trend-bar" style="height: 100%"></div>
                                        <div class="trend-bar" style="height: 70%"></div>
                                        <div class="trend-bar" style="height: 30%"></div>
                                    </div>
                                    <span class="trend-number">273</span>
                                </td>
                                <td class="scope-cell">
                                    <div class="scope-item">集群: 10001大区</div>
                                    <div class="scope-item">主机: 124台</div>
                                </td>
                                <td class="priority-cell">
                                    <span class="priority priority-medium">中</span>
                                </td>
                                <td class="status-cell">待审核</td>
                                <td class="assignee-cell">
                                    <span class="assignee">未指派</span>
                                    <span class="dropdown-arrow">▼</span>
                                </td>
                                <td class="action-cell">
                                    <button class="action-btn">标记为已解决</button>
                                    <span class="dropdown-arrow">▼</span>
                                </td>
                            </tr>
                            <tr>
                                <td class="issue-cell">
                                    <div class="issue-title">sn.lobby服务故障引发集群告警</div>
                                    <div class="issue-subtitle">NullPointerException</div>
                                    <div class="issue-meta">
                                        <span class="issue-type regression-issue">回归问题</span>
                                        <span class="issue-events">告警事件: 124</span>
                                    </div>
                                </td>
                                <td class="tags-cell">
                                    <span class="tag tag-test">测试环境</span>
                                    <span class="tag tag-cluster">集群告警</span>
                                </td>
                                <td class="time-cell">15s ago</td>
                                <td class="time-cell">8 mo</td>
                                <td class="trend-cell">
                                    <div class="trend-chart">
                                        <div class="trend-bar" style="height: 20%"></div>
                                        <div class="trend-bar" style="height: 40%"></div>
                                        <div class="trend-bar" style="height: 60%"></div>
                                        <div class="trend-bar" style="height: 80%"></div>
                                        <div class="trend-bar" style="height: 100%"></div>
                                        <div class="trend-bar" style="height: 70%"></div>
                                        <div class="trend-bar" style="height: 30%"></div>
                                    </div>
                                    <span class="trend-number">273</span>
                                </td>
                                <td class="scope-cell">
                                    <div class="scope-item">cluster=BCS-K8S-41630</div>
                                    <div class="scope-item">pod=lobby-755d985c86-tnjz4</div>
                                    <div class="scope-item">container: 30</div>
                                </td>
                                <td class="priority-cell">
                                    <span class="priority priority-high">高</span>
                                </td>
                                <td class="status-cell">待审核</td>
                                <td class="assignee-cell">
                                    <span class="assignee">未指派</span>
                                    <span class="dropdown-arrow">▼</span>
                                </td>
                                <td class="action-cell">
                                    <button class="action-btn">标记为已解决</button>
                                    <span class="dropdown-arrow">▼</span>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    }
    
    // 绑定Issues页面事件
    bindIssuesEvents() {
        // 过滤器事件
        document.querySelectorAll('.filter-select').forEach(select => {
            select.addEventListener('change', (e) => {
                console.log('过滤器变更:', e.target.value);
                // 这里可以添加实际的过滤逻辑
            });
        });
        
        // 操作按钮事件
        document.querySelectorAll('.action-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                console.log('操作按钮点击:', btn.textContent);
                alert(`执行操作: ${btn.textContent}`);
            });
        });
        
        // 问题类型标签点击事件
        document.querySelectorAll('.issue-type').forEach(type => {
            type.addEventListener('click', (e) => {
                e.preventDefault();
                console.log('问题类型点击:', type.textContent);
            });
        });
        
        // 标签点击事件
        document.querySelectorAll('.tag').forEach(tag => {
            tag.addEventListener('click', (e) => {
                e.preventDefault();
                console.log('标签点击:', tag.textContent);
            });
        });
        
        // 新建问题按钮事件
        document.querySelector('.btn-primary')?.addEventListener('click', (e) => {
            e.preventDefault();
            console.log('新建问题按钮点击');
            alert('新建问题功能');
        });
        
        // 导出按钮事件
        document.querySelector('.btn-secondary')?.addEventListener('click', (e) => {
            e.preventDefault();
            console.log('导出按钮点击');
            alert('导出功能');
        });
    }
    
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', () => {
    new BlueWhalePlatform();
});

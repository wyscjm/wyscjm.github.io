document.addEventListener("DOMContentLoaded", function() {
  // 获取所有链接
  const links = document.getElementsByTagName('a');
  
  for (let link of links) {
    // 跳过锚点链接和JavaScript链接
    if (link.hash || link.href.startsWith('javascript:')) continue;
    
    // 判断是否为外部链接（非本站）
    const isExternal = link.hostname !== location.hostname;
    
    // 设置外部链接在新标签页打开
    if (isExternal) {
      link.target = "_blank";
      link.rel = "noopener noreferrer"; // 安全建议
    }
    // 内部链接默认在当前页打开（MkDocs 默认行为）
  }
});
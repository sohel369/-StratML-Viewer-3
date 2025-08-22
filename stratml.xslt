<xsl:template match="PerformanceIndicator">
  <div class="pi">
    <div class="label">
      <strong><xsl:value-of select="Title"/></strong> 
      (<xsl:value-of select="Measure/Period"/>)
    </div>

    <!-- Inline SVG line chart -->
    <svg width="300" height="80" class="svg-bar">
      <rect width="300" height="80" fill="#f9f9f9" stroke="#ccc"/>
      <polyline fill="none" stroke="#2196F3" stroke-width="2">
        <xsl:for-each select="Measure/Values/Value">
          <xsl:variable name="index" select="position() - 1"/>
          <xsl:variable name="x" select="$index * (300 div count(../Value)) + 10"/>
          <xsl:variable name="y" select="80 - (number(.) div number(../Target)) * 70"/>
          <xsl:value-of select="concat($x, ',', $y, ' ')"/>
        </xsl:for-each>
      </polyline>
    </svg>

    <div class="label">
      Target: <xsl:value-of select="Measure/Target"/>
    </div>
  </div>
</xsl:template>
